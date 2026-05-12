// AI helper:
// Change `playerVehicle` to any key in VEHICLE_ASSETS below.
// Examples:
// - "Change my car to a truck" -> playerVehicle: 'truck'
// - "Change my car to a police car" -> playerVehicle: 'policeCar'
// - "Change my car to a speed boat" -> playerVehicle: 'speedBoat'
export const GAME_ASSETS = {
	playerVehicle: 'truckYellow',
	npcVehicles: [ 'truckGreen', 'truckPurple', 'truckRed' ],
};

const STARTER_MODEL_PATH = 'models/';
const CAR_KIT_PATH = 'kenney_car-kit/Models/GLB format/';
const WATERCRAFT_PATH = 'kenney_watercraft-pack/Models/GLB format/';
const VEHICLE_SCALE = 0.5;

function starterModel( fileName ) {

	return {
		path: `${ STARTER_MODEL_PATH }${ fileName }.glb`,
	};

}

function vehicleModel( path, label, aliases = [] ) {

	return {
		category: 'vehicle',
		label,
		path,
		scale: VEHICLE_SCALE,
		aliases,
	};

}

function carKitVehicle( fileName, label, aliases = [] ) {

	return vehicleModel( `${ CAR_KIT_PATH }${ fileName }.glb`, label, aliases );

}

function watercraftVehicle( fileName, label, aliases = [] ) {

	return vehicleModel( `${ WATERCRAFT_PATH }${ fileName }.glb`, label, aliases );

}

export const MODEL_ASSETS = {
	truckYellow: vehicleModel( 'models/vehicle-truck-yellow.glb', 'Yellow starter truck', [ 'yellow truck', 'starter truck', 'default car' ] ),
	truckGreen: vehicleModel( 'models/vehicle-truck-green.glb', 'Green starter truck', [ 'green truck' ] ),
	truckPurple: vehicleModel( 'models/vehicle-truck-purple.glb', 'Purple starter truck', [ 'purple truck' ] ),
	truckRed: vehicleModel( 'models/vehicle-truck-red.glb', 'Red starter truck', [ 'red truck' ] ),

	ambulance: carKitVehicle( 'ambulance', 'Ambulance', [ 'medical car' ] ),
	deliveryVan: carKitVehicle( 'delivery', 'Delivery van', [ 'delivery', 'mail truck' ] ),
	firetruck: carKitVehicle( 'firetruck', 'Firetruck', [ 'fire truck', 'fire engine' ] ),
	garbageTruck: carKitVehicle( 'garbage-truck', 'Garbage truck', [ 'trash truck' ] ),
	hatchbackSports: carKitVehicle( 'hatchback-sports', 'Sports hatchback', [ 'hatchback', 'sports car' ] ),
	kartBlue: carKitVehicle( 'kart-oobi', 'Blue kart', [ 'blue kart', 'go kart' ] ),
	kartGreen: carKitVehicle( 'kart-ooli', 'Green kart', [ 'green kart' ] ),
	kartOrange: carKitVehicle( 'kart-oodi', 'Orange kart', [ 'orange kart' ] ),
	kartPurple: carKitVehicle( 'kart-oopi', 'Purple kart', [ 'purple kart' ] ),
	kartRed: carKitVehicle( 'kart-oozi', 'Red kart', [ 'red kart' ] ),
	policeCar: carKitVehicle( 'police', 'Police car', [ 'police', 'cop car' ] ),
	raceCar: carKitVehicle( 'race', 'Race car', [ 'racing car', 'formula car' ] ),
	futureRaceCar: carKitVehicle( 'race-future', 'Future race car', [ 'future car', 'sci fi car' ] ),
	sedan: carKitVehicle( 'sedan', 'Sedan', [ 'car' ] ),
	sedanSports: carKitVehicle( 'sedan-sports', 'Sports sedan' ),
	suv: carKitVehicle( 'suv', 'SUV' ),
	luxurySuv: carKitVehicle( 'suv-luxury', 'Luxury SUV', [ 'luxury suv' ] ),
	taxi: carKitVehicle( 'taxi', 'Taxi', [ 'cab' ] ),
	tractor: carKitVehicle( 'tractor', 'Tractor', [ 'farm tractor' ] ),
	tractorPolice: carKitVehicle( 'tractor-police', 'Police tractor' ),
	tractorShovel: carKitVehicle( 'tractor-shovel', 'Shovel tractor', [ 'bulldozer', 'loader' ] ),
	truck: carKitVehicle( 'truck', 'Truck', [ 'pickup', 'pickup truck' ] ),
	flatbedTruck: carKitVehicle( 'truck-flat', 'Flatbed truck', [ 'flat truck' ] ),
	van: carKitVehicle( 'van', 'Van', [ 'minivan' ] ),

	fanBoat: watercraftVehicle( 'boat-fan', 'Fan boat', [ 'airboat' ] ),
	fishingBoat: watercraftVehicle( 'boat-fishing-small', 'Fishing boat', [ 'small fishing boat' ] ),
	rowBoat: watercraftVehicle( 'boat-row-small', 'Small row boat', [ 'rowboat' ] ),
	largeRowBoat: watercraftVehicle( 'boat-row-large', 'Large row boat' ),
	sailBoatA: watercraftVehicle( 'boat-sail-a', 'Sail boat A', [ 'sailboat' ] ),
	sailBoatB: watercraftVehicle( 'boat-sail-b', 'Sail boat B' ),
	speedBoat: watercraftVehicle( 'boat-speed-a', 'Speed boat', [ 'boat', 'speedboat' ] ),
	speedBoatB: watercraftVehicle( 'boat-speed-b', 'Speed boat B' ),
	speedBoatC: watercraftVehicle( 'boat-speed-c', 'Speed boat C' ),
	speedBoatD: watercraftVehicle( 'boat-speed-d', 'Speed boat D' ),
	speedBoatE: watercraftVehicle( 'boat-speed-e', 'Speed boat E' ),
	speedBoatF: watercraftVehicle( 'boat-speed-f', 'Speed boat F' ),
	speedBoatG: watercraftVehicle( 'boat-speed-g', 'Speed boat G' ),
	speedBoatH: watercraftVehicle( 'boat-speed-h', 'Speed boat H' ),
	speedBoatI: watercraftVehicle( 'boat-speed-i', 'Speed boat I' ),
	speedBoatJ: watercraftVehicle( 'boat-speed-j', 'Speed boat J' ),
	towBoatA: watercraftVehicle( 'boat-tow-a', 'Tow boat A', [ 'tow boat' ] ),
	towBoatB: watercraftVehicle( 'boat-tow-b', 'Tow boat B' ),
	tugBoatA: watercraftVehicle( 'boat-tug-a', 'Tug boat A', [ 'tugboat' ] ),
	tugBoatB: watercraftVehicle( 'boat-tug-b', 'Tug boat B' ),
	tugBoatC: watercraftVehicle( 'boat-tug-c', 'Tug boat C' ),
	cargoShipA: watercraftVehicle( 'ship-cargo-a', 'Cargo ship A', [ 'cargo ship' ] ),
	cargoShipB: watercraftVehicle( 'ship-cargo-b', 'Cargo ship B' ),
	cargoShipC: watercraftVehicle( 'ship-cargo-c', 'Cargo ship C' ),
	largeShip: watercraftVehicle( 'ship-large', 'Large ship' ),
	oceanLiner: watercraftVehicle( 'ship-ocean-liner', 'Ocean liner', [ 'cruise ship' ] ),
	smallOceanLiner: watercraftVehicle( 'ship-ocean-liner-small', 'Small ocean liner' ),
	smallShip: watercraftVehicle( 'ship-small', 'Small ship' ),

	'track-straight': starterModel( 'track-straight' ),
	'track-corner': starterModel( 'track-corner' ),
	'track-bump': starterModel( 'track-bump' ),
	'track-finish': starterModel( 'track-finish' ),
	'decoration-empty': starterModel( 'decoration-empty' ),
	'decoration-forest': starterModel( 'decoration-forest' ),
	'decoration-tents': starterModel( 'decoration-tents' ),
};

export const VEHICLE_ASSETS = Object.fromEntries(
	Object.entries( MODEL_ASSETS ).filter( ( [ , asset ] ) => asset.category === 'vehicle' )
);

const VEHICLE_ALIAS_LOOKUP = new Map();

for ( const [ id, asset ] of Object.entries( VEHICLE_ASSETS ) ) {

	VEHICLE_ALIAS_LOOKUP.set( normalizeAssetName( id ), id );
	VEHICLE_ALIAS_LOOKUP.set( normalizeAssetName( asset.label ), id );

	for ( const alias of asset.aliases || [] ) {

		VEHICLE_ALIAS_LOOKUP.set( normalizeAssetName( alias ), id );

	}

}

export function getModelAsset( id ) {

	const asset = MODEL_ASSETS[ id ];

	if ( ! asset ) {

		throw new Error( `Unknown model asset: ${ id }` );

	}

	return asset;

}

export function resolveVehicleAssetId( name ) {

	if ( ! name ) return null;
	return VEHICLE_ALIAS_LOOKUP.get( normalizeAssetName( name ) ) || null;

}

export function collectGameModelIds( gameAssets = GAME_ASSETS ) {

	const ids = [
		gameAssets.playerVehicle,
		...( gameAssets.npcVehicles || [] ),
		'track-straight',
		'track-corner',
		'track-bump',
		'track-finish',
		'decoration-empty',
		'decoration-forest',
		'decoration-tents',
	];

	return [ ...new Set( ids ) ];

}

export function listVehicleChoices() {

	return Object.entries( VEHICLE_ASSETS )
		.map( ( [ id, asset ] ) => `${ id } - ${ asset.label }` )
		.join( '\n' );

}

function normalizeAssetName( value ) {

	return String( value ).toLowerCase().replace( /[^a-z0-9]+/g, '' );

}
