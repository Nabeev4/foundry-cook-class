
Hooks.once("ready", async () => {
  if (!game.user.isGM) return;

  const resp = await fetch("modules/cook-class-deluxe/data/cook-data.json");
  const data = await resp.json();

  const folderName = "Cook Class Deluxe";
  let folder = game.folders.find(f => f.name === folderName && f.type === "Item");
  if (!folder) folder = await Folder.create({name: folderName, type: "Item"});

  if (!game.items.find(i => i.name === "Cook" && i.type === "class")) {
    await Item.create({...data.class, folder: folder.id});
  }

  for (const f of data.features) {
    if (!game.items.find(i => i.name === f.name)) {
      await Item.create({
        name: f.name,
        type: "feat",
        img: "icons/consumables/food/meat-ribs-cooked-brown.webp",
        system: {
          description: {value: f.name + " class feature."},
          level: f.level
        },
        folder: folder.id
      });
    }
  }

  for (const [sub, levels] of Object.entries(data.subclasses)) {
    if (!game.items.find(i => i.name === sub)) {
      await Item.create({
        name: sub,
        type: "subclass",
        img: "icons/tools/cooking/pot-steam-brown.webp",
        system: {
          classIdentifier: "cook",
          description: {value: sub + " specialization."}
        },
        folder: folder.id
      });
    }

    for (const lvl of levels) {
      const featureName = sub + " Feature " + lvl;
      if (!game.items.find(i => i.name === featureName)) {
        await Item.create({
          name: featureName,
          type: "feat",
          system: {description: {value: sub + " feature gained at level " + lvl}},
          folder: folder.id
        });
      }
    }
  }

  for (const m of data.morsels) {
    if (!game.items.find(i => i.name === m)) {
      await Item.create({
        name: m,
        type: "feat",
        img: "icons/consumables/food/meat-ribs-cooked-brown.webp",
        system: {
          description: {value: "Magical morsel: " + m},
          activation: {type: "action", cost: 1}
        },
        folder: folder.id
      });
    }
  }

  console.log("Cook Class Deluxe imported.");
});
