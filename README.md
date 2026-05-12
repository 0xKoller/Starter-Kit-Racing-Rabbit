# Starter Kit Racing

A JavaScript/Three.js port of [Kenney's Starter Kit Racing](https://github.com/KenneyNL/Starter-Kit-Racing).

[Live demo](https://mrdoob.github.io/Starter-Kit-Racing/)

## Credits

- Game assets by [Kenney](https://kenney.nl/) (CC0)
- Physics engine: [crashcat](https://github.com/isaac-mason/crashcat)
- Ported to JavaScript with [Claude](https://claude.ai/)

## Swapping Game Assets

This template is set up so kids can ask an AI assistant for simple asset swaps, like:

```text
Change my car to a firetruck.
Change my car to a police car.
Change my car to a speed boat.
Make the other racers taxis.
```

The AI should edit [js/GameAssets.js](js/GameAssets.js). The main line is:

```js
playerVehicle: 'truckYellow',
```

Change that value to any key in `VEHICLE_ASSETS`, for example:

```js
playerVehicle: 'firetruck',
```

Common choices:

```text
truck, firetruck, garbageTruck, policeCar, raceCar, futureRaceCar,
taxi, ambulance, van, tractor, sedan, suv, kartRed, kartBlue,
speedBoat, fishingBoat, sailBoatA, tugBoatA, cargoShipA
```

You can also test a vehicle without editing code by adding `?vehicle=` to the URL:

```text
index.html?vehicle=policeCar
index.html?vehicle=speedBoat
```

The source asset folders are:

- `kenney_car-kit/Models/GLB format/`
- `kenney_watercraft-pack/Models/GLB format/`
