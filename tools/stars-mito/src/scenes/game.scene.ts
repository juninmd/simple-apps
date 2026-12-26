import { CursedDraftService } from "../services/cursed_draft.service";
import { DiplomaticAsylumService } from '../services/diplomatic_asylum.service';
import { PharmaTransmissionService } from '../services/pharma_transmission.service';
import { ApathyProtocolService } from '../services/apathy_protocol.service';
import { PhantomClonerService } from '../services/phantom_cloner.service';
import { MemoryWiperService } from '../services/memory_wiper.service';
import { ProtocolInterpreterService } from '../services/protocol_interpreter.service';
import { AquaticVanguardService } from '../services/aquatic_vanguard.service';
import { RebelHelmetService } from '../services/rebel_helmet.service';
import { RestrainingBoltService } from '../services/restraining_bolt.service';
import Phaser from 'phaser';
import { VoiceService } from '../services/voice.service';
import { OffscreenService } from '../services/offscreen.service';
import { MapBackdrop } from '../art/map_backdrop';
import { getMap, DEFAULT_MAP } from '../data/maps';
import { buildHudFrame, buildPauseButton } from '../ui/hud';
import { respectReducedMotion } from '../ui/motion';
import { PauseClock } from '../services/pause.service';
import { COLORS, textStyle } from '../ui/theme';
import { StorageService } from '../services/storage.service';
import { RunState } from '../services/run_state.service';
import { TractorBudgetService } from '../services/tractor_budget.service';
import { intelEarned } from '../data/intel';
import { SurpriseService } from '../services/surprise.service';
import { DecoyService } from '../services/decoy.service';
import { ExileService } from '../services/exile.service';
import { HyperwaitService } from '../services/hyperwait.service';
import { AllegoryService } from '../services/allegory.service';
import { IndomitableService } from '../services/indomitable.service';
import { EconomyService } from '../services/economy.service';
import { CouncilService } from '../services/council.service';
import { CrimsonService } from '../services/crimson.service';
import { TranscendenceService } from '../services/transcendence.service';
import { NoveltyService } from '../services/novelty.service';
import { TelekineticService } from '../services/telekinetic.service';
import { CorporateCreditService } from '../services/corporate_credit.service';
import { PatriotStrikeService } from '../services/patriot_strike.service';
import { ForceAwakesService } from '../services/force_awakes.service';
import { MarketForceService } from '../services/market_force.service';
import { SatelliteService } from "../services/satellite.service";
import { CommsJammerService } from '../services/comms_jammer.service';
import { SeismicService } from '../services/seismic.service';
import { TruthMinistryService } from '../services/truth_ministry.service';
import { GeneralService } from '../services/general.service';
import { AstrologyService } from '../services/astrology.service';
import { BananaSaberService } from '../services/banana_saber.service';
import { AllocationService } from '../services/allocation.service';
import { LivestockService } from '../services/livestock.service';
import { DataCourierService } from '../services/data_courier.service';
import { FractionService } from '../services/fraction.service';
import { RebellionService } from '../services/rebellion.service';
import { NumeralsService } from '../services/numerals.service';
import { NiobiumService } from '../services/niobium.service';
import { BarricadeService } from '../services/barricade.service';
import { EnergyFenceService } from '../services/energy_fence.service';
import { InstantCreditService } from '../services/instant_credit.service';
import { ChancellorService } from '../services/chancellor.service';
import { VeteranService } from '../services/veteran.service';
import { FlatGalaxyService } from '../services/flat_galaxy.service';
import { BanishedService } from '../services/banished.service';
import { ResonanceService } from '../services/resonance.service';
import { AstralSignalService } from '../services/astral_signal.service';
import { CarWashService } from '../services/car_wash.service';
import { DroneStrikeService } from '../services/drone_strike.service';
import { KesselTruffleService } from '../services/kessel_truffle.service';
import { MicroTransactionService } from '../services/micro_transaction.service';
import { ThermalFilterService } from '../services/thermal_filter.service';
import { SpeederService } from '../services/speeder.service';
import { PhantomElectorService } from '../services/phantom_elector.service';
import { CloroShieldService } from '../services/cloro_shield.service';
import { CrustaceanService } from '../services/crustacean.service';
import { FourLinesService } from '../services/four_lines.service';
import { GestureArtilleryService } from '../services/gesture_artillery.service';
import { UfoDisclosureService } from '../services/ufo_disclosure.service';
import { FateCoreService } from '../services/fate_core.service';
import { SectorDefenseService } from '../services/sector_defense.service';
import { VitalityService } from '../services/vitality.service';
import { HydroBypassService } from '../services/hydro_bypass.service';
import { PatriotCellService } from '../services/patriot_cell.service';
import { CursedJewelService } from '../services/cursed_jewel.service';

import { PizzaTruceService } from '../services/pizza_truce.service';
import { HighGroundService } from '../services/high_ground.service';
import { GoldenFaucetService } from '../services/golden_faucet.service';
import { SpectralAideService } from '../services/spectral_aide.service';
import { BountyHunterService } from '../services/bounty_hunter.service';
import { ExecutivePenService } from '../services/executive_pen.service';
import { PrivatizationService } from '../services/privatization.service';
import { TeflonService } from '../services/teflon.service';
import { HoloNetService } from '../services/holonet.service';
import { AzureCondensateService } from '../services/azure_condensate.service';
import { EmergencyAidService } from '../services/emergency_aid.service';
import { GoldenShowerService } from '../services/golden_shower.service';
import { CarboniteService } from '../services/carbonite.service';
import { FestiveAcolyteService } from '../services/festive_acolyte.service';
import { MartyrService } from '../services/martyr.service';
import { ShadowCommandoService } from '../services/shadow_commando.service';
import { SanctuaryService } from '../services/sanctuary.service';
import { OverrideService } from '../services/override.service';
import { ProxyService } from '../services/proxy.service';
import { VacationService } from '../services/vacation.service';
import { VermifugeService } from '../services/vermifuge.service';
import { MotorcadeService } from '../services/motorcade.service';
import { FamiliarService } from '../services/familiar.service';
import { OverthrowService } from '../services/overthrow.service';
import { AnomalyService } from '../services/anomaly.service';

import { ParallelIntelService } from '../services/parallel_intel.service';
import { ChronoSmugglerService } from '../services/chrono_smuggler.service';
import { ReptilianService } from '../services/reptilian.service';
import { BinaryAlignmentService } from '../services/binary_alignment.service';
import { HoloTireService } from '../services/holo_tire.service';
import { GravediggerService } from '../services/gravedigger.service';
import { LogisticsCompassService } from '../services/logistics_compass.service';
import { CoreSyndicateService } from '../services/core_syndicate.service';
import { ArborealVisionService } from '../services/arboreal_vision.service';
import { GastronomicDiplomacyService } from '../services/gastronomic_diplomacy.service';
import { BactaPouchService } from '../services/bacta_pouch.service';
import { PhantomWingmanService } from '../services/phantom_wingman.service';
import { BreachProtocolService } from '../services/breach_protocol.service';
import { OrbitalExtensionService } from '../services/orbital_extension.service';
import { BurgerFlipperService } from '../services/burger_flipper.service';
import { SecretOrderService } from '../services/secret_order.service';
import { ElderStatesmanService } from '../services/elder_statesman.service';
import { FarofaService } from '../services/farofa.service';
import { ShadowCabinetService } from '../services/shadow_cabinet.service';
import { SenateDebateService } from '../services/senate_debate.service';

import { EightyNineProtocolService } from '../services/eighty_nine_protocol.service';
import { IpirangaStationService } from '../services/ipiranga_station.service';

import { PatriotSignalService } from '../services/patriot_signal.service';
import { BillionaireSatelliteService } from '../services/billionaire_satellite.service';
import { CoupDraftService } from '../services/coup_draft.service';

import { FiscalParadiseService } from '../services/fiscal_paradise.service';
import { MilitiaEnforcerService } from '../services/militia_enforcer.service';

export enum BossState {
    IDLE,
    MOVING,
    ATTACK_NEWS,
    ATTACK_GAVEL,
    ATTACK_BEAM,
    ATTACK_GOLDEN
}

import { XSignalService } from '../services/x_signal.service';
import { VanguardTransportService } from '../services/vanguard_transport.service';
import { RubberSignalService } from '../services/rubber_signal.service';
import { RevisionismService } from '../services/revisionism.service';
import { BlockadeService } from '../services/blockade.service';
import { CentennialService } from '../services/centennial.service';
import { ArmamentDirectiveService } from '../services/armament_directive.service';
import { CounterfeitService } from '../services/counterfeit.service';
import { AvianService } from '../services/avian.service';
import { GloDirectiveService } from '../services/glo_directive.service';
import { CetaceanService } from '../services/cetacean.service';
import { DefectorService } from '../services/defector.service';
import { DimensionService } from '../services/dimension.service';
import { AstroMaintenanceService } from '../services/astro_maintenance.service';
import { CarpProtocolService } from '../services/carp_protocol.service';
import { EchoChamberService } from '../services/echo_chamber.service';
import { UntraceableShipService } from '../services/untraceable_ship.service';
import { PhysicalAssetService } from '../services/physical_asset.service';
import { FiscalBreachService } from '../services/fiscal_breach.service';
import { DiplomaticCargoService } from '../services/diplomatic_cargo.service';
import { ImmortalityService } from '../services/immortality.service';
import { TruckPatriotService } from '../services/truck_patriot.service';
import { GagOrderService } from '../services/gag_order.service';
import { FlashDrivePurgeService } from '../services/flash_drive_purge.service';
import { AnalogAuditService } from '../services/analog_audit.service';
import { InfiniteLedgerService } from '../services/infinite_ledger.service';
import { AthleticConditioningService } from '../services/athletic_conditioning.service';


export class GameScene extends Phaser.Scene {
    private restrainingBolts!: Phaser.Physics.Arcade.Group;
    private rebelHelmets!: Phaser.Physics.Arcade.Group;
    private creditRelays!: Phaser.Physics.Arcade.Group;
    // Properties
    public player!: Phaser.Physics.Arcade.Sprite;
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    private shiftKey!: Phaser.Input.Keyboard.Key;
    private titanKey!: Phaser.Input.Keyboard.Key;
    private sosKey!: Phaser.Input.Keyboard.Key;
    private backdrop!: MapBackdrop;
    private bullets!: Phaser.Physics.Arcade.Group;
    private enemies!: Phaser.Physics.Arcade.Group;
    private boss!: Phaser.Physics.Arcade.Sprite;
    public scoreText!: Phaser.GameObjects.Text;
    private creditsText!: Phaser.GameObjects.Text;

    // Game State
    private readonly runState = new RunState();
    public score: number = 0;
    private creditsScore: number = 0;
    private runFinished: boolean = false;
    private pauseClock?: PauseClock;
    private gameSpeed: number = 200;
    private sectorKey: string = DEFAULT_MAP;
    private upgradeStats: any;

    // Flags
    public isUnbreakable: boolean = false;
    public isTeflonActive: boolean = false;
    public isTitanMode: boolean = false;
    public isGatorMode: boolean = false;
    private isStealthMode: boolean = false;
    private isLegendMode: boolean = false;
    private isBeamActive: boolean = false;
    private bossActive: boolean = false;
    private isAuditMode: boolean = false;
    private isPenActive: boolean = false;
    private superCabinetActive: boolean = false;
    private glitchActive: boolean = false;
    private isHitchhiking: boolean = false;
    private hitchhikeTruckTarget: any = null;
    public isFamiliarMode: boolean = false;
    public isVitalityMode: boolean = false;
    public isChoking: boolean = false;
    private isUnderestimating: boolean = false;
    private isSpreadShotActive: boolean = false;
    private isPrivatizationActive: boolean = false;
    private momentum: number = 0;
    private isLiveMode: boolean = false;
    private playerHasLeech: boolean = false;
    public invertedControls: boolean = false;
    private isNiobiumActive: boolean = false;
    private isRainActive: boolean = false;
    private isRationActive: boolean = false;
    private isFilibusterActive: boolean = false;
    private hasResurrected: boolean = false;
    private isImponderable: boolean = false;
    private isFlashing: boolean = false;
    private saberActive: boolean = false;
    public isSecretOrderActive: boolean = false;
    private saberActiveTimer: number = 0;
    public isBanished: boolean = false;
    public isInSanctuary: boolean = false;
    public isOverrideActive: boolean = false;
    public isGoldenShowerActive: boolean = false;
    public isCarbonite: boolean = false;
    public isVacationing: boolean = false;
    public isWipingData: boolean = false;
    public isGravediggerMode: boolean = false;
    public isArborealVisionActive: boolean = false;
    public isLogisticsInverted: boolean = false;
    public isTruceActive: boolean = false;

    // New Feature states
    public isInvisibleGripActive: boolean = false;

    public nauticalLanyards!: Phaser.Physics.Arcade.Group;
    public waterWakes!: Phaser.Physics.Arcade.Group;
    public analogPrinters!: Phaser.Physics.Arcade.Group;
    public auditReceipts!: Phaser.Physics.Arcade.Group;
    public isAquaticMode: boolean = false;
    public activeDecoy: Phaser.Physics.Arcade.Sprite | null = null;
    private isHyperDashing: boolean = false;
    public isExiled: boolean = false;
    public isApathetic: boolean = false;
    public isFiscalBreachActive: boolean = false;
    public apathyHolocrons!: Phaser.Physics.Arcade.Group;
    public isHyperwaitActive: boolean = false;
    public isAquaDashing: boolean = false;
    public isSpeederMode: boolean = false;
    public isOrbitalExtensionActive: boolean = false;

    // SOS Alien Trigger
    private sosTimer: number = 0;
    private sosTriggered: boolean = false;

    private currentStance: 'LIBERTY' | 'ORDER' = 'LIBERTY';

    // Groups
    private powerups!: Phaser.Physics.Arcade.Group;
    private satelliteDishes!: Phaser.Physics.Arcade.Group;
    private broadcasterDrones!: Phaser.Physics.Arcade.Group;
    private broadcastWaves!: Phaser.Physics.Arcade.Group;
    private niobiumGroup!: Phaser.Physics.Arcade.Group;
    private quadrantMapGroup!: Phaser.Physics.Arcade.Group;
    private fuelGroup!: Phaser.Physics.Arcade.Group;
    private milkGroup!: Phaser.Physics.Arcade.Group;
    private ballotGroup!: Phaser.Physics.Arcade.Group;
    private penGroup!: Phaser.Physics.Arcade.Group;
    private radioGroup!: Phaser.Physics.Arcade.Group;
    private microphones!: Phaser.Physics.Arcade.Group;
    private liveGroup!: Phaser.Physics.Arcade.Group;
    private wingmen!: Phaser.Physics.Arcade.Group;
    private convoyGroup!: Phaser.Physics.Arcade.Group;
    private phantomGroup!: Phaser.Physics.Arcade.Group;
    private saberItems!: Phaser.Physics.Arcade.Group;
    private rainDrops!: Phaser.Physics.Arcade.Group;
    private emas!: Phaser.Physics.Arcade.Group;
    private redTape!: Phaser.Physics.Arcade.Group;
    private censorshipBars!: Phaser.Physics.Arcade.Group;
    private melonTrucks!: Phaser.Physics.Arcade.Group;
    private patriotTrucks!: Phaser.Physics.Arcade.Group;
    private gavels!: Phaser.Physics.Arcade.Group;
    public togas!: Phaser.Physics.Arcade.Group;
    private rockets!: Phaser.Physics.Arcade.Group;
    private disinfoPulses!: Phaser.Physics.Arcade.Group;
    private soundwaves!: Phaser.Physics.Arcade.Group;
    private inkBlobs!: Phaser.Physics.Arcade.Group;
    private briefcases!: Phaser.Physics.Arcade.Group;
    private cabinetDrones!: Phaser.Physics.Arcade.Group;
    private tractors!: Phaser.Physics.Arcade.Group;
    private stfProbes!: Phaser.Physics.Arcade.Group;
    private orangeDrones!: Phaser.Physics.Arcade.Group;
    private talkeys!: Phaser.Physics.Arcade.Group;
    private filibusters!: Phaser.Physics.Arcade.Group;
    private fallacies!: Phaser.Physics.Arcade.Group;
    private coins!: Phaser.Physics.Arcade.Group;
    private fakeNewsGroup!: Phaser.Physics.Arcade.Group;
    private fourLinesPowerups!: Phaser.Physics.Arcade.Group;
    private fourLinesActiveGroup!: Phaser.Physics.Arcade.Group;
    private sacredTires!: Phaser.Physics.Arcade.Group;
    private bluePills!: Phaser.Physics.Arcade.Group;
    public kyberInks!: Phaser.Physics.Arcade.Group;
    public phantomPens!: Phaser.Physics.Arcade.Group;

    // New Features Groups
    private patriotCells!: Phaser.Physics.Arcade.Group;
    private seismicBeams!: Phaser.Physics.Arcade.Group;
    private serums!: Phaser.Physics.Arcade.Group;
    private cloaks!: Phaser.Physics.Arcade.Group;
    private rogueBlades!: Phaser.Physics.Arcade.Group;
    private flashdrives!: Phaser.Physics.Arcade.Group;
    private goldenFaucets!: Phaser.Physics.Arcade.Group;
    private mythicDrops!: Phaser.Physics.Arcade.Group;
    private aidBoxes!: Phaser.Physics.Arcade.Group;
    private cloroPills!: Phaser.Physics.Arcade.Group;
    public cloroShieldHits: number = 0;
    private carboniteBlocks!: Phaser.Physics.Arcade.Group;
    public pizzaSlices!: Phaser.Physics.Arcade.Group;
    public pizzaBoxes!: Phaser.Physics.Arcade.Group;
    public highGrounds!: Phaser.Physics.Arcade.Group;
    private draftDecrees!: Phaser.Physics.Arcade.Group;
    public isDraftActive: boolean = false;
    private tractorModules!: Phaser.Physics.Arcade.Group;
    private motorcycleKeys!: Phaser.Physics.Arcade.Group;
    private goldenCompasses!: Phaser.Physics.Arcade.Group;
    public teflonCoatings!: Phaser.Physics.Arcade.Group;
    private supremeCapes!: Phaser.Physics.Arcade.Group;
    private gagOrders!: Phaser.Physics.Arcade.Group;
    private patriotHorns!: Phaser.Physics.Arcade.Group;
    private spaceCattleGroup!: Phaser.Physics.Arcade.Group;
    private holocrons!: Phaser.Physics.Arcade.Group;
    private goldenDrops!: Phaser.Physics.Arcade.Group;
    private rallyBeacons!: Phaser.Physics.Arcade.Group;
    private patriotStrikers!: Phaser.Physics.Arcade.Group;

    // Allegory Features Groups
    private syntheticProteins!: Phaser.Physics.Arcade.Group;
    private orbitalChairs!: Phaser.Physics.Arcade.Group;
    private activeChairs!: Phaser.Physics.Arcade.Group; // Added group to hold active weapons and not the pickups
    private classifiedArchives!: Phaser.Physics.Arcade.Group;
    private melonVanguards!: Phaser.Physics.Arcade.Group;
    private indomitableCores!: Phaser.Physics.Arcade.Group;
    private kesselTruffles!: Phaser.Physics.Arcade.Group;
    private encryptedEnvelopes!: Phaser.Physics.Arcade.Group;

    public isHoloNetActive: boolean = false;
    public recOverlay!: Phaser.GameObjects.Image;
    private liveBadges!: Phaser.Physics.Arcade.Group;
    private drone01s!: Phaser.Physics.Arcade.Group;
    private orbitalBeams!: Phaser.Physics.Arcade.Group;
    private terracottaFilters!: Phaser.Physics.Arcade.Group;
    private truthWaters!: Phaser.Physics.Arcade.Group;
    private smuggledJewels!: Phaser.Physics.Arcade.Group;
    private auditDrones!: Phaser.Physics.Arcade.Group;

    // Surprise Features
    private pixCrystals!: Phaser.Physics.Arcade.Group;
    private shadowCouncilTriggers!: Phaser.Physics.Arcade.Group;
    private crimsonLeviathans!: Phaser.Physics.Arcade.Group;
    private taxOrbs!: Phaser.Physics.Arcade.Group;
    private gloDecrees!: Phaser.Physics.Arcade.Group;
    private gloCruisers!: Phaser.Physics.Arcade.Group;
    private triCores!: Phaser.Physics.Arcade.Group;
    private invisibleGrips!: Phaser.Physics.Arcade.Group;

    public fractionCores!: Phaser.Physics.Arcade.Group;
    public fractionDrones!: Phaser.Physics.Arcade.Group;
    public activeFractionDrone: Phaser.Physics.Arcade.Sprite | null = null;

    // New Mechanics Groups
    public familyCrests!: Phaser.Physics.Arcade.Group;
    public numeralDrones!: Phaser.Physics.Arcade.Group;
    public energyFences!: Phaser.Physics.Arcade.Group;
    public activeBarricades!: Phaser.Physics.Arcade.Group;
    public activeEnergyFence: Phaser.Physics.Arcade.Sprite | null = null;
    public chancellorRibbons!: Phaser.Physics.Arcade.Group;
    public scrapPermits!: Phaser.Physics.Arcade.Group;
    public scrapTurrets!: Phaser.Physics.Arcade.Group;
    private resistanceBands!: Phaser.Physics.Arcade.Group;

    // Novelty Mechanics Groups
    private aquaDrives!: Phaser.Physics.Arcade.Group;
    public siphonDrones!: Phaser.Physics.Arcade.Group;
    private thermalPills!: Phaser.Physics.Arcade.Group;
    private gasClouds!: Phaser.Physics.Arcade.Group;

    // New Mechanic Groups
    private biometricScanners!: Phaser.Physics.Arcade.Group;
    public phantomElectors!: Phaser.Physics.Arcade.Group;

    // Shrimp & Aide Groups
    private spaceShrimps!: Phaser.Physics.Arcade.Group;
    private acaiBowls!: Phaser.Physics.Arcade.Group;
    public pharmaTransmissions!: Phaser.Physics.Arcade.Group;
    public ignoredPharmaCount: number = 0;
    public goulashRations!: Phaser.Physics.Arcade.Group;
    public diplomatDrones!: Phaser.Physics.Arcade.Group;

    private spectralAides!: Phaser.Physics.Arcade.Group;

    private veteranBadges!: Phaser.Physics.Arcade.Group;
    private swampNebulas!: Phaser.Physics.Arcade.Group;
    private flatDiscs!: Phaser.Physics.Arcade.Group;
    public tribunalWarrants!: Phaser.Physics.Arcade.Group;
    public zealots!: Phaser.Physics.Arcade.Group;

    // New Features Groups

    private cabinetDossiers!: Phaser.Physics.Arcade.Group;
    public shadowClones!: Phaser.Physics.Arcade.Group;
    private truthMinistryShips!: Phaser.Physics.Arcade.Group;
    private mourningStars!: Phaser.Physics.Arcade.Group;
    private allocationCruisers!: Phaser.Physics.Arcade.Group;

    // Astrology Service
    private astralPipes!: Phaser.Physics.Arcade.Group;
    private spectralPhilosophers!: Phaser.Physics.Arcade.Group;

    // Rebellion Service
    private slicerDatapads!: Phaser.Physics.Arcade.Group;
    private tentPowerups!: Phaser.Physics.Arcade.Group;
    private rebelCamps!: Phaser.Physics.Arcade.Group;

    // Resonance Service
    private resonanceCrystals!: Phaser.Physics.Arcade.Group;
    private resonanceDrones!: Phaser.Physics.Arcade.Group;

    public mythicSpeeders!: Phaser.Physics.Arcade.Group;
    public isImmortalMode: boolean = false;
    public immortalityKeys!: Phaser.Physics.Arcade.Group;

    public xRouters!: Phaser.Physics.Arcade.Group;
    public hoodOrnaments!: Phaser.Physics.Arcade.Group;
    public treadBeacons!: Phaser.Physics.Arcade.Group;
    public heavyTransports!: Phaser.Physics.Arcade.Group;

    // Tractor Budget
    private budgetDatapads!: Phaser.Physics.Arcade.Group;
    private ghostTractors!: Phaser.Physics.Arcade.Group;

    // Diplomatic Cargo
    private diplomaticEscorts!: Phaser.Physics.Arcade.Group;
    private spiceCanisters!: Phaser.Physics.Arcade.Group;

    // Project Mechanics Groups
    private phantomCloners!: Phaser.Physics.Arcade.Group;
    private beskarBadges!: Phaser.Physics.Arcade.Group;
    private cacMercenaries!: Phaser.Physics.Arcade.Group;
    private bicPens!: Phaser.Physics.Arcade.Group;
    private bicSaberBlades!: Phaser.Physics.Arcade.Group;
    private bananasSaberItems!: Phaser.Physics.Arcade.Group;
    private orbitingBananasSabers!: Phaser.Physics.Arcade.Group;
    private azureCondensates!: Phaser.Physics.Arcade.Group;
    private privatizationSparks!: Phaser.Physics.Arcade.Group;

    // Festive Acolyte & Martyr Mechanics Groups
    private orthodoxRelics!: Phaser.Physics.Arcade.Group;
    private festiveAcolytes!: Phaser.Physics.Arcade.Group;
    private fallacyPulses!: Phaser.Physics.Arcade.Group;
    private assassinDaggers!: Phaser.Physics.Arcade.Group;

    // Phantom Commando Groups
    private shadowMedals!: Phaser.Physics.Arcade.Group;
    private shadowCommandos!: Phaser.Physics.Arcade.Group;
    private shadowBlasters!: Phaser.Physics.Arcade.Group;

    public holoProjectors!: Phaser.Physics.Arcade.Group;
    public holoTires!: Phaser.Physics.Arcade.Group;
    public anthemNotes!: Phaser.Physics.Arcade.Group;

    private consularSeals!: Phaser.Physics.Arcade.Group;
    private analogReceipts!: Phaser.Physics.Arcade.Group;

    public proxyChips!: Phaser.Physics.Arcade.Group;
    public proxyDrones!: Phaser.Physics.Arcade.Group;
    public vacationTickets!: Phaser.Physics.Arcade.Group;

    // New Features Groups

    public corruptedDatacrons!: Phaser.Physics.Arcade.Group;

    // NEW GROUPS
    public secretBudgets!: Phaser.Physics.Arcade.Group;
    public shadowDossiers!: Phaser.Physics.Arcade.Group;
    public intelProbes!: Phaser.Physics.Arcade.Group;
    public chronoWatches!: Phaser.Physics.Arcade.Group;

    public residentialKeycards!: Phaser.Physics.Arcade.Group;
    public watchTurrets!: Phaser.Physics.Arcade.Group;
    public turretLasers!: Phaser.Physics.Arcade.Group;

    public realEstateDeeds!: Phaser.Physics.Arcade.Group;
    public physicalCredits!: Phaser.Physics.Arcade.Group;

    public glitchFragments!: Phaser.Physics.Arcade.Group;
    public blockadeShips!: Phaser.Physics.Arcade.Group;
    public centennialSeals!: Phaser.Physics.Arcade.Group;
    public forgedPasses!: Phaser.Physics.Arcade.Group;
    public creditChips!: Phaser.Physics.Arcade.Group;
    public fateCores!: Phaser.Physics.Arcade.Group;
    public isFateDeciding: boolean = false;
    public isAscended: boolean = false;
    public desertStriders!: Phaser.Physics.Arcade.Group;
    public inquisitorHolocrons!: Phaser.Physics.Arcade.Group;
    public rogueInquisitors!: Phaser.Physics.Arcade.Group;
    public dimensionTears!: Phaser.Physics.Arcade.Group;
    public isInvertedDimension: boolean = false;

    // Breach Protocol Mechanics Groups
    public breachTokens!: Phaser.Physics.Arcade.Group;
    public swarmDrones!: Phaser.Physics.Arcade.Group;

    // Elder Statesman Mechanic Groups
    public ancientScrolls!: Phaser.Physics.Arcade.Group;
    public spectralCounts!: Phaser.Physics.Arcade.Group;

    public councilPodiums!: Phaser.Physics.Arcade.Group;
    public debatePods!: Phaser.Physics.Arcade.Group;
    public isDebatePhase: boolean = false;

    // --- 89k Enigma Protocol Groups ---
    public phantomCheques!: Phaser.Physics.Arcade.Group;
    public galacticAuditors!: Phaser.Physics.Arcade.Group;

    // --- Supply Outpost Group ---
    public ipirangaStations!: Phaser.Physics.Arcade.Group;

    // --- Fiscal Paradise & Militia Enforcer Groups ---
    public offshoreAccounts!: Phaser.Physics.Arcade.Group;
    public taxHavenShields!: Phaser.Physics.Arcade.Group;
    public unreportedAssets!: Phaser.Physics.Arcade.Group;
    public isFiscalParadiseActive: boolean = false;

    public militiaBadges!: Phaser.Physics.Arcade.Group;
    public militiaEnforcers!: Phaser.Physics.Arcade.Group;
    public isMilitiaActive: boolean = false;

    // --- New Memory Mechanics Groups ---
    public phantomLedgers!: Phaser.Physics.Arcade.Group;
    public phantomDroids!: Phaser.Physics.Arcade.Group;
    public protocolBadges!: Phaser.Physics.Arcade.Group;
    public gravediggerShovels!: Phaser.Physics.Arcade.Group;
    public spaceTombstones!: Phaser.Physics.Arcade.Group;
    public logisticsCompasses!: Phaser.Physics.Arcade.Group;
    public syndicateContracts!: Phaser.Physics.Arcade.Group;
    public syndicateCruisers!: Phaser.Physics.Arcade.Group;
    public thermalSkillets!: Phaser.Physics.Arcade.Group;
    public bactaPouches!: Phaser.Physics.Arcade.Group;
    public arborealKybers!: Phaser.Physics.Arcade.Group;
    public cyanDrones!: Phaser.Physics.Arcade.Group;
    public magentaDrones!: Phaser.Physics.Arcade.Group;
    public cyanLasers!: Phaser.Physics.Arcade.Group;
    public magentaLasers!: Phaser.Physics.Arcade.Group;

    // Misc
    private shieldSprite!: Phaser.GameObjects.Sprite;
    private saberSprite!: Phaser.Physics.Arcade.Sprite;
    private squadronEmitter!: Phaser.GameObjects.Particles.ParticleEmitter;
    private explosionEmitter!: Phaser.GameObjects.Particles.ParticleEmitter;
    private trailEmitter!: Phaser.GameObjects.Particles.ParticleEmitter;

    // New Mechanics Groups
    private astralSignals!: Phaser.Physics.Arcade.Group;

    // Car Wash Mechanics Groups
    private evidenceFolders!: Phaser.Physics.Arcade.Group;

    // Gesture Artillery
    public holoGestures!: Phaser.Physics.Arcade.Group;
    public activeHoloHands!: Phaser.Physics.Arcade.Group;
    public kineticPulses!: Phaser.Physics.Arcade.Group;

    // Timers
    private enemyTimer!: Phaser.Time.TimerEvent;
    private decreeTimer!: Phaser.Time.TimerEvent;

    // New features logic vars
    private isUploadingTruth: boolean = false;
    private hasTractorBeam: boolean = false;
    public isSignaling: boolean = false;
    public activeAstralBeam: Phaser.GameObjects.Sprite | null = null;
    public isCarWashActive: boolean = false;
    public binaryPrisms!: Phaser.Physics.Arcade.Group;
    public isBinaryAlignmentActive: boolean = false;

    // --- Herd Bypass / Desert Mirage Variables ---
    public agroTokens!: Phaser.Physics.Arcade.Group;
    public bovineCruisers!: Phaser.Physics.Arcade.Group;
    public flashDrives!: Phaser.Physics.Arcade.Group;
    public flashDrivePurges!: Phaser.Physics.Arcade.Group;
    public vitalityHolocrons!: Phaser.Physics.Arcade.Group;
    public riverMaps!: Phaser.Physics.Arcade.Group;
    public hydroRivers!: Phaser.Physics.Arcade.Group;
    public sandRations!: Phaser.Physics.Arcade.Group;
    public sandParticles!: Phaser.Physics.Arcade.Group;
    public dataBytes!: Phaser.Physics.Arcade.Group;
    public kyberPatties!: Phaser.Physics.Arcade.Group;
    public diplomaticBurgers!: Phaser.Physics.Arcade.Group;
    public thermalSpatulas!: Phaser.Physics.Arcade.Group;
    public isBurgerFlipperMode: boolean = false;
    public isMirageActive: boolean = false;

    public isCleanRecordActive: boolean = false;
    public activeCarWashBeam: Phaser.GameObjects.Sprite | null = null;

    // Logic vars
    private isSilenced: boolean = false;
    /* removed duplicate isEchoChamberActive */
    public isVeteranMode: boolean = false;
    public isNebulaSlowed: boolean = false;
    public isFlatMode: boolean = false;
    private truthMeter: number = 0;
    private polarization: number = 0;
    private pens: number = 0;
    private fuelCount: number = 0;
    private lastFired: number = 0;
    private nextTransportSpawnTime: number = 40000;
    private nextBeaconSpawnTime: number = 50000;
    private lastTap: number = 0;

    // Cetacean Service
    private nebulaWhales!: Phaser.Physics.Arcade.Group;
    private wardenShips!: Phaser.Physics.Arcade.Group;
    private kyberAmbers!: Phaser.Physics.Arcade.Group;

    // Vermifuge & Ledger
    private kyloroCrystals!: Phaser.Physics.Arcade.Group;
    private opaqueDatacards!: Phaser.Physics.Arcade.Group;
    private infiniteLedgerItems!: Phaser.Physics.Arcade.Group;
    private unknownSaucers!: Phaser.Physics.Arcade.Group;
    public wipedHdds!: Phaser.Physics.Arcade.Group;
    public blankTapes!: Phaser.Physics.Arcade.Group;
    public bananasSabers!: Phaser.Physics.Arcade.Group;
    public activeBananaSabers!: Phaser.Physics.Arcade.Group;
    public isBananaSaberActive: boolean = false;

    // New Mechanics
    private coreTreats!: Phaser.Physics.Arcade.Group;
    private rustyJeeps!: Phaser.Physics.Arcade.Group;
    private microSpores!: Phaser.Physics.Arcade.Group;

    // Armament Directive
    public legumeCrates!: Phaser.Physics.Arcade.Group;
    public civilianBlasters!: Phaser.Physics.Arcade.Group;

    // Astro Maintenance
    private paintCans!: Phaser.Physics.Arcade.Group;
    public maintenanceDrones!: Phaser.Physics.Arcade.Group;
    private laserCurbs!: Phaser.Physics.Arcade.Group;

    // Carp Protocol
    private royalCarps!: Phaser.Physics.Arcade.Group;
    private monCarps!: Phaser.Physics.Arcade.Group;
    private goldenCredits!: Phaser.Physics.Arcade.Group;

    // Echo Chamber
    public isEchoChamberActive: boolean = false;
    public activeBotDrones: any[] = [];
    private echoRouters!: Phaser.Physics.Arcade.Group;
    private botDronesGroup!: Phaser.Physics.Arcade.Group;
    public isUntraceable: boolean = false;
    private untraceableShips!: Phaser.Physics.Arcade.Group;
    public isUntraceableSpeed: boolean = false;
    private cartelJewels!: Phaser.Physics.Arcade.Group;
    private customsInquisitors!: Phaser.Physics.Arcade.Group;
    private ceilingBreakers!: Phaser.Physics.Arcade.Group;
    private debtTokens!: Phaser.Physics.Arcade.Group;
    private esotericCompasses!: Phaser.Physics.Arcade.Group;

    // Boss Logic
    private bossState: BossState = BossState.IDLE;
    private bossTimer: number = 0;
    private bossHealth: number = 200;
    private bossMaxHealth: number = 200;
    private bossPhase: number = 1;
    private bossHealthBar!: Phaser.GameObjects.Graphics;

    // UI
    private truthBarFill!: Phaser.GameObjects.Rectangle;
    private creditsBarFill!: Phaser.GameObjects.Rectangle;
    private polarizationBar!: Phaser.GameObjects.Graphics;
    private stanceText!: Phaser.GameObjects.Text;
    private comboText!: Phaser.GameObjects.Text;
    private newsText!: Phaser.GameObjects.Text;
    private echoChamberOverlay!: Phaser.GameObjects.Rectangle;

    private audioCtx: any;

    constructor() {
        super('GameScene');
    }

    init(data: any) {
        this.runState.reset(this);
        this.sectorKey = data.sector || DEFAULT_MAP;
        const stats = StorageService.getState().upgrades;
        this.upgradeStats = stats;
    }

    create() {
        respectReducedMotion(this);
        this.setupPause();
        FourLinesService.init(this);

        const map = getMap(this.sectorKey);
        this.cameras.main.setBackgroundColor(map.bg);
        this.backdrop = new MapBackdrop(this, map.id);
        this.add.text(this.scale.width / 2, this.scale.height - 24, `${map.name} · ${map.place}`, textStyle(18, COLORS.white, false)).setOrigin(0.5).setAlpha(0.7).setDepth(18);

        // Player
        this.player = this.physics.add.sprite(this.scale.width / 2, this.scale.height - 100, 'player');
        this.player.setCollideWorldBounds(true);
        this.player.setDrag(200);
        this.player.setDamping(true);
        this.player.setDepth(10);

        // Shield
        this.shieldSprite = this.add.sprite(0, 0, 'shield');
        this.shieldSprite.setVisible(false);
        this.shieldSprite.setDepth(11);

        // Saber
        this.saberSprite = this.physics.add.sprite(0, 0, 'mythic_saber');
        this.saberSprite.setVisible(false);
        this.saberSprite.setDepth(12);

        // Emitters
        this.trailEmitter = this.add.particles(0, 0, 'bullet', {
            speed: 100,
            scale: { start: 0.5, end: 0 },
            lifespan: 400,
            blendMode: 'ADD',
            tint: 0x00ffff,
            follow: this.player,
            followOffset: { x: 0, y: 30 },
            emitting: true
        });
        this.trailEmitter.setDepth(9);

        this.squadronEmitter = this.add.particles(0, 0, 'flag', {
            speed: 20,
            scale: { start: 1.5, end: 0 },
            lifespan: 1000,
            frequency: 30,
            quantity: 2,
            follow: this.player,
            emitting: false
        });
        this.squadronEmitter.setDepth(9);

        // One emitter for every blast: createExplosion() only fires it at a point.
        this.explosionEmitter = this.add.particles(0, 0, 'amb_dot', {
            speed: { min: 80, max: 340 },
            scale: { start: 5, end: 0 },
            tint: [0xffffff, 0xffdf00, 0xff7a00],
            lifespan: { min: 250, max: 500 },
            blendMode: 'ADD',
            emitting: false
        });
        this.explosionEmitter.setDepth(16);

        // Initialize Groups
        this.bullets = this.physics.add.group({ classType: Phaser.Physics.Arcade.Image, defaultKey: 'bullet', maxSize: 50, runChildUpdate: true });
        this.enemies = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'enemy', maxSize: 50, runChildUpdate: true });
        this.powerups = this.physics.add.group({ defaultKey: 'powerup', maxSize: 30, runChildUpdate: true });
        this.satelliteDishes = this.physics.add.group({ defaultKey: 'satellite_dish', maxSize: 2, runChildUpdate: true });
        this.broadcasterDrones = this.physics.add.group({ defaultKey: 'broadcaster_drone', runChildUpdate: true });
        this.broadcastWaves = this.physics.add.group({ defaultKey: 'broadcast_wave', runChildUpdate: true });
        this.niobiumGroup = this.physics.add.group({ defaultKey: 'niobium', maxSize: 5, runChildUpdate: true });
        this.quadrantMapGroup = this.physics.add.group({ defaultKey: 'quadrant_map', maxSize: 2, runChildUpdate: true });
        this.fuelGroup = this.physics.add.group({ defaultKey: 'fuel', maxSize: 3, runChildUpdate: true });
        this.milkGroup = this.physics.add.group({ defaultKey: 'condensed_milk', maxSize: 5, runChildUpdate: true });
        this.ballotGroup = this.physics.add.group({ defaultKey: 'paper_ballot', maxSize: 5, runChildUpdate: true });
        this.penGroup = this.physics.add.group({ defaultKey: 'golden_pen', maxSize: 2, runChildUpdate: true });
        this.radioGroup = this.physics.add.group({ defaultKey: 'radio', maxSize: 2, runChildUpdate: true });
        this.microphones = this.physics.add.group({ defaultKey: 'microphone', maxSize: 5, runChildUpdate: true });
        this.liveGroup = this.physics.add.group({ defaultKey: 'heart_like', maxSize: 50, runChildUpdate: true });
        this.wingmen = this.physics.add.group({ defaultKey: 'wingman', maxSize: 2, runChildUpdate: true });
        this.convoyGroup = this.physics.add.group({ defaultKey: 'convoy_unit', runChildUpdate: true });
        this.phantomGroup = this.physics.add.group({ defaultKey: 'phantom_enemy', maxSize: 10, runChildUpdate: true });
        this.saberItems = this.physics.add.group({ defaultKey: 'chainsaw', maxSize: 1, runChildUpdate: true });
        this.rainDrops = this.physics.add.group({ classType: Phaser.Physics.Arcade.Image, defaultKey: 'rain_drop', maxSize: 100, runChildUpdate: true });
        this.emas = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'ema', maxSize: 5, runChildUpdate: true });
        this.redTape = this.physics.add.group({ defaultKey: 'red_tape', runChildUpdate: true, immovable: true, allowGravity: false });
        this.censorshipBars = this.physics.add.group({ defaultKey: 'censorship_bar', runChildUpdate: true, immovable: true, allowGravity: false });
        this.melonTrucks = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'melon_truck', maxSize: 3, runChildUpdate: true });
        this.patriotTrucks = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'patriot_truck', maxSize: 1, runChildUpdate: true });
        this.gavels = this.physics.add.group({ classType: Phaser.Physics.Arcade.Image, defaultKey: 'gavel', maxSize: 20, runChildUpdate: true });
        this.togas = this.physics.add.group({ defaultKey: 'toga', maxSize: 5, runChildUpdate: true });
        this.restrainingBolts = this.physics.add.group({ defaultKey: 'restraining_bolt', maxSize: 3, runChildUpdate: true });
        this.rebelHelmets = this.physics.add.group({ defaultKey: 'rebel_helmet', maxSize: 3, runChildUpdate: true });
        this.creditRelays = this.physics.add.group({ defaultKey: 'credit_relay', maxSize: 3, runChildUpdate: true });
        this.analogPrinters = this.physics.add.group({ defaultKey: 'analog_printer', maxSize: 2, runChildUpdate: true });
        this.auditReceipts = this.physics.add.group({ defaultKey: 'audit_receipt', runChildUpdate: true });
        this.rockets = this.physics.add.group({ classType: Phaser.Physics.Arcade.Image, defaultKey: 'rocket', maxSize: 20, runChildUpdate: true });
        this.disinfoPulses = this.physics.add.group({ classType: Phaser.Physics.Arcade.Image, defaultKey: 'disinfo_pulse', maxSize: 20, runChildUpdate: true });
        this.soundwaves = this.physics.add.group({ classType: Phaser.Physics.Arcade.Image, defaultKey: 'soundwave', maxSize: 20, runChildUpdate: true });
        this.inkBlobs = this.physics.add.group({ defaultKey: 'ink_blob', maxSize: 30, runChildUpdate: true });
        this.briefcases = this.physics.add.group({ defaultKey: 'briefcase', maxSize: 5, runChildUpdate: true });
        this.cabinetDrones = this.physics.add.group({ defaultKey: 'cabinet_drone', runChildUpdate: true });
        this.tractors = this.physics.add.group({ defaultKey: 'tractor', runChildUpdate: true });
        this.stfProbes = this.physics.add.group({ defaultKey: 'stf_probe', maxSize: 3, runChildUpdate: true });
        this.holoProjectors = this.physics.add.group({ defaultKey: 'holo_projector', maxSize: 2, runChildUpdate: true });
        this.holoTires = this.physics.add.group({ defaultKey: 'holo_tire', maxSize: 2, runChildUpdate: true });
        this.anthemNotes = this.physics.add.group({ defaultKey: 'anthem_note', maxSize: 20, runChildUpdate: true });
        this.orangeDrones = this.physics.add.group({ defaultKey: 'orange_drone', maxSize: 1, runChildUpdate: true });
        this.talkeys = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'talkey', maxSize: 5, runChildUpdate: true });
        this.filibusters = this.physics.add.group({ defaultKey: 'filibuster', runChildUpdate: true });
        this.fallacies = this.physics.add.group({ runChildUpdate: true });
        this.coins = this.physics.add.group({ defaultKey: 'powerup', maxSize: 50, runChildUpdate: true });
        this.fakeNewsGroup = this.physics.add.group({ defaultKey: 'fake_news', runChildUpdate: true });
        this.fourLinesPowerups = this.physics.add.group({ defaultKey: 'four_lines_core', maxSize: 5, runChildUpdate: true });
        this.fourLinesActiveGroup = this.physics.add.group({ runChildUpdate: true });
        this.sacredTires = this.physics.add.group({ defaultKey: 'sacred_tire', runChildUpdate: true, immovable: true, allowGravity: false });
        this.bluePills = this.physics.add.group({ defaultKey: 'blue_pill', maxSize: 2, runChildUpdate: true });
        this.kyberInks = this.physics.add.group({ defaultKey: 'kyber_ink', maxSize: 2, runChildUpdate: true });
        this.phantomPens = this.physics.add.group({ defaultKey: 'phantom_pen', maxSize: 10, runChildUpdate: true });

        // Initialize Herd Bypass / Desert Mirage groups
        this.agroTokens = this.physics.add.group({ defaultKey: 'agro_token', maxSize: 5, runChildUpdate: true });
        this.bovineCruisers = this.physics.add.group({ defaultKey: 'bovine_cruiser', maxSize: 10, runChildUpdate: true });
        this.flashDrives = this.physics.add.group({ defaultKey: 'flash_drive', maxSize: 5, runChildUpdate: true });
        this.flashDrivePurges = this.physics.add.group({ defaultKey: 'flash_drive', maxSize: 2, runChildUpdate: true });
        this.vitalityHolocrons = this.physics.add.group({ defaultKey: 'vitality_holocron', maxSize: 2, runChildUpdate: true });
        this.riverMaps = this.physics.add.group({ defaultKey: 'river_map', maxSize: 2, runChildUpdate: true });
        this.hydroRivers = this.physics.add.group({ defaultKey: 'hydro_river', maxSize: 1, runChildUpdate: true });
        this.sandRations = this.physics.add.group({ defaultKey: 'sand_ration', maxSize: 2, runChildUpdate: true });
        this.sandParticles = this.physics.add.group({ defaultKey: 'sand_particle', maxSize: 200, runChildUpdate: true });
        this.dataBytes = this.physics.add.group({ defaultKey: 'data_byte', maxSize: 20, runChildUpdate: true });
        this.kyberPatties = this.physics.add.group({ defaultKey: 'kyber_patty', maxSize: 10, runChildUpdate: true });
        this.diplomaticBurgers = this.physics.add.group({ defaultKey: 'diplomatic_burger', maxSize: 2, runChildUpdate: true });
        this.thermalSpatulas = this.physics.add.group({ defaultKey: 'thermal_spatula', maxSize: 10, runChildUpdate: true });

        this.proxyChips = this.physics.add.group({ defaultKey: 'proxy_chip', maxSize: 2, runChildUpdate: true });
        this.proxyDrones = this.physics.add.group({ defaultKey: 'proxy_drone', maxSize: 2, runChildUpdate: true });
        this.vacationTickets = this.physics.add.group({ defaultKey: 'vacation_ticket', maxSize: 2, runChildUpdate: true });

        // New Features
        this.patriotCells = this.physics.add.group({ defaultKey: 'patriot_cell', maxSize: 2, runChildUpdate: true });
        this.seismicBeams = this.physics.add.group({ defaultKey: 'seismic_beam', runChildUpdate: true });
        this.serums = this.physics.add.group({ defaultKey: 'serum_vial', maxSize: 2, runChildUpdate: true });
        this.cloaks = this.physics.add.group({ defaultKey: 'stealth_cloak', maxSize: 2, runChildUpdate: true });
        this.rogueBlades = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'rogue_blade', maxSize: 5, runChildUpdate: true });
        this.flashdrives = this.physics.add.group({ defaultKey: 'flashdrive', maxSize: 2, runChildUpdate: true });
        this.goldenFaucets = this.physics.add.group({ defaultKey: 'golden_faucet', maxSize: 2, runChildUpdate: true });
        this.mythicDrops = this.physics.add.group({ defaultKey: 'mythic_drop', runChildUpdate: true });
        this.aidBoxes = this.physics.add.group({ defaultKey: 'emergency_aid_box', maxSize: 2, runChildUpdate: true });
        this.cloroPills = this.physics.add.group({ defaultKey: 'cloro_pill', maxSize: 2, runChildUpdate: true });

        this.pizzaSlices = this.physics.add.group({ defaultKey: 'pizza_slice', maxSize: 20, runChildUpdate: true });

        this.pizzaBoxes = this.physics.add.group({ defaultKey: 'pizza_box', maxSize: 2, runChildUpdate: true });

        this.highGrounds = this.physics.add.group({ defaultKey: 'high_ground_icon', maxSize: 2, runChildUpdate: true });

        this.carboniteBlocks = this.physics.add.group({ defaultKey: 'carbonite_block', maxSize: 2, runChildUpdate: true });
        this.draftDecrees = this.physics.add.group({ defaultKey: 'decree_scroll', runChildUpdate: true });
        this.tractorModules = this.physics.add.group({ defaultKey: 'tractor_module', maxSize: 2, runChildUpdate: true });
        this.teflonCoatings = this.physics.add.group({ defaultKey: 'teflon_coating', maxSize: 2, runChildUpdate: true });
        this.motorcycleKeys = this.physics.add.group({ defaultKey: 'motorcycle_keys', maxSize: 2, runChildUpdate: true });
        this.goldenCompasses = this.physics.add.group({ defaultKey: 'golden_compass', maxSize: 2, runChildUpdate: true });
        this.supremeCapes = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'supreme_cape', maxSize: 2, runChildUpdate: true });
        this.gagOrders = this.physics.add.group({ defaultKey: 'gag_order', runChildUpdate: true });
        this.patriotHorns = this.physics.add.group({ defaultKey: 'patriot_horn', maxSize: 2, runChildUpdate: true });
        this.spaceCattleGroup = this.physics.add.group({ defaultKey: 'space_cattle', runChildUpdate: true });
        this.holocrons = this.physics.add.group({ defaultKey: 'holocron', maxSize: 2, runChildUpdate: true });
        this.goldenDrops = this.physics.add.group({ defaultKey: 'golden_drop', maxSize: 30, runChildUpdate: true });
        this.rallyBeacons = this.physics.add.group({ defaultKey: 'rally_beacon', maxSize: 2, runChildUpdate: true });
        this.patriotStrikers = this.physics.add.group({ defaultKey: 'motociata_unit', runChildUpdate: true });
        this.syntheticProteins = this.physics.add.group({ defaultKey: 'synthetic_protein', maxSize: 2, runChildUpdate: true });
        this.orbitalChairs = this.physics.add.group({ defaultKey: 'orbital_chair', maxSize: 2, runChildUpdate: true });
        this.activeChairs = this.physics.add.group({ defaultKey: 'orbital_chair', maxSize: 2, runChildUpdate: true }); // Holds the actual rotating weapon
        this.classifiedArchives = this.physics.add.group({ defaultKey: 'classified_archive', maxSize: 2, runChildUpdate: true });
        this.melonVanguards = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'melon_vanguard', maxSize: 3, runChildUpdate: true });
        this.indomitableCores = this.physics.add.group({ defaultKey: 'indomitable_core', maxSize: 2, runChildUpdate: true });
        this.kesselTruffles = this.physics.add.group({ defaultKey: 'kessel_truffle', maxSize: 3, runChildUpdate: true });
        this.encryptedEnvelopes = this.physics.add.group({ defaultKey: 'encrypted_envelope', maxSize: 3, runChildUpdate: true });
        this.liveBadges = this.physics.add.group({ defaultKey: 'live_badge', maxSize: 2, runChildUpdate: true });
        this.drone01s = this.physics.add.group({ defaultKey: 'drone_01', maxSize: 2, runChildUpdate: true });
        this.orbitalBeams = this.physics.add.group({ defaultKey: 'orbital_beam', runChildUpdate: true });

        // Holo-Net Broadcast Overlay
        this.recOverlay = this.add.image(this.scale.width / 2, this.scale.height / 2, 'rec_overlay');
        this.recOverlay.setDepth(100);
        this.recOverlay.setVisible(false);
        this.terracottaFilters = this.physics.add.group({ defaultKey: 'terracotta_filter', maxSize: 2, runChildUpdate: true });
        this.truthWaters = this.physics.add.group({ defaultKey: 'truth_water', maxSize: 10, runChildUpdate: true });
        this.smuggledJewels = this.physics.add.group({ defaultKey: 'smuggled_jewel', maxSize: 2, runChildUpdate: true });
        this.auditDrones = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'audit_drone', maxSize: 2, runChildUpdate: true });

        // New features
        this.truthMinistryShips = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'truth_ministry_ship', maxSize: 1, runChildUpdate: true });
        this.mourningStars = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'mourning_star', maxSize: 2, runChildUpdate: true });
        this.allocationCruisers = this.physics.add.group({ defaultKey: 'allocation_cruiser', maxSize: 1, runChildUpdate: true });

        // Astrology Service
        this.astralPipes = this.physics.add.group({ defaultKey: 'astral_pipe', maxSize: 2, runChildUpdate: true });
        this.spectralPhilosophers = this.physics.add.group({ defaultKey: 'spectral_philosopher', maxSize: 1, runChildUpdate: true });

        // Rebellion Service
        this.slicerDatapads = this.physics.add.group({ defaultKey: 'slicer_datapad', maxSize: 2, runChildUpdate: true });
        this.tentPowerups = this.physics.add.group({ defaultKey: 'tent_powerup', maxSize: 2, runChildUpdate: true });
        this.rebelCamps = this.physics.add.group({ defaultKey: 'rebel_tent', maxSize: 1, runChildUpdate: true });

        // Surprise Features
        this.pixCrystals = this.physics.add.group({ defaultKey: 'credits_crystal', maxSize: 3, runChildUpdate: true });
        this.shadowCouncilTriggers = this.physics.add.group({ defaultKey: 'briefcase', maxSize: 1, runChildUpdate: true });
        this.crimsonLeviathans = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'crimson_leviathan', maxSize: 1, runChildUpdate: true });
        this.taxOrbs = this.physics.add.group({ classType: Phaser.Physics.Arcade.Image, defaultKey: 'tax_orb', maxSize: 10, runChildUpdate: true });
        this.gloDecrees = this.physics.add.group({ defaultKey: 'glo_decree', maxSize: 2, runChildUpdate: true });
        this.gloCruisers = this.physics.add.group({ defaultKey: 'glo_cruiser', runChildUpdate: true });
        this.triCores = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'tri_core', maxSize: 1, runChildUpdate: true });
        this.invisibleGrips = this.physics.add.group({ defaultKey: 'invisible_grip', maxSize: 2, runChildUpdate: true });

        this.fractionCores = this.physics.add.group({ defaultKey: 'fraction_core', maxSize: 2, runChildUpdate: true });
        this.fractionDrones = this.physics.add.group({ defaultKey: 'fraction_drone', maxSize: 1, runChildUpdate: true });

        // New Mechanics
        this.familyCrests = this.physics.add.group({ defaultKey: 'family_crest', maxSize: 2, runChildUpdate: true });
        this.numeralDrones = this.physics.add.group({ runChildUpdate: true });
        this.energyFences = this.physics.add.group({ defaultKey: 'energy_fence', maxSize: 2, runChildUpdate: true });
        this.activeBarricades = this.physics.add.group({ runChildUpdate: true });
        this.chancellorRibbons = this.physics.add.group({ defaultKey: 'chancellor_ribbon', maxSize: 2, runChildUpdate: true });
        this.scrapPermits = this.physics.add.group({ defaultKey: 'scrap_permit', maxSize: 2, runChildUpdate: true });
        this.scrapTurrets = this.physics.add.group({ defaultKey: 'scrap_turret', maxSize: 1, runChildUpdate: true });
        this.resistanceBands = this.physics.add.group({ defaultKey: 'resistance_band', maxSize: 2, runChildUpdate: true });

        // Novelty Features
        this.aquaDrives = this.physics.add.group({ defaultKey: 'aqua_drive', maxSize: 2, runChildUpdate: true });
        this.siphonDrones = this.physics.add.group({ defaultKey: 'siphon_drone', maxSize: 2, runChildUpdate: true });
        this.thermalPills = this.physics.add.group({ defaultKey: 'thermal_pill', maxSize: 5, runChildUpdate: true });
        this.gasClouds = this.physics.add.group({ defaultKey: 'gas_cloud', maxSize: 5, runChildUpdate: true });

        // New Mechanic Groups
        this.biometricScanners = this.physics.add.group({ defaultKey: 'biometric_scanner', maxSize: 2, runChildUpdate: true });
        this.phantomElectors = this.physics.add.group({ defaultKey: 'player', maxSize: 4, runChildUpdate: true });
        this.holoGestures = this.physics.add.group({ defaultKey: 'holo_gesture', maxSize: 3, runChildUpdate: true });
        this.activeHoloHands = this.physics.add.group({ defaultKey: 'holo_hand', maxSize: 2, runChildUpdate: true });
        this.kineticPulses = this.physics.add.group({ defaultKey: 'kinetic_pulse', maxSize: 30, runChildUpdate: true });

        this.spaceShrimps = this.physics.add.group({ defaultKey: 'space_shrimp', maxSize: 2, runChildUpdate: true });
        this.acaiBowls = this.physics.add.group({ defaultKey: 'acai_bowl', maxSize: 2, runChildUpdate: true });
        this.pharmaTransmissions = this.physics.add.group({ defaultKey: 'pharma_transmission', maxSize: 5, runChildUpdate: true });
        this.goulashRations = this.physics.add.group({ defaultKey: 'goulash_ration', maxSize: 2, runChildUpdate: true });
        this.apathyHolocrons = this.physics.add.group({ defaultKey: 'apathy_holocron', maxSize: 2, runChildUpdate: true });
        this.physics.add.overlap(this.player, this.apathyHolocrons, (player: any, item: any) => { item.destroy(); ApathyProtocolService.activate(this, player); }, undefined, this);

        this.diplomatDrones = this.physics.add.group({ defaultKey: 'diplomat_drone', maxSize: 5, runChildUpdate: true });

        this.spectralAides = this.physics.add.group({ defaultKey: 'spectral_aide', runChildUpdate: true });

        this.veteranBadges = this.physics.add.group({ defaultKey: 'veteran_badge', maxSize: 2, runChildUpdate: true });
        this.swampNebulas = this.physics.add.group({ defaultKey: 'swamp_nebula', maxSize: 3, runChildUpdate: true });
        this.flatDiscs = this.physics.add.group({ defaultKey: 'flat_disc', maxSize: 2, runChildUpdate: true });
        this.tribunalWarrants = this.physics.add.group({ defaultKey: 'tribunal_warrant', maxSize: 2, runChildUpdate: true });

        this.nauticalLanyards = this.physics.add.group({ defaultKey: 'nautical_lanyard', maxSize: 5, runChildUpdate: true });
        this.waterWakes = this.physics.add.group({ defaultKey: 'water_wake', maxSize: 50 });
        this.zealots = this.physics.add.group({ defaultKey: 'zealot_drone', runChildUpdate: true });

        this.resonanceCrystals = this.physics.add.group({ defaultKey: 'resonance_crystal', maxSize: 2, runChildUpdate: true });
        this.resonanceDrones = this.physics.add.group({ defaultKey: 'resonance_drone', runChildUpdate: true });

        this.astralSignals = this.physics.add.group({ defaultKey: 'astral_signal', maxSize: 2, runChildUpdate: true });
        this.binaryPrisms = this.physics.add.group({ defaultKey: 'binary_prism', maxSize: 2, runChildUpdate: true });

        // Car Wash
        this.evidenceFolders = this.physics.add.group({ defaultKey: 'evidence_folder', maxSize: 2, runChildUpdate: true });

        this.mythicSpeeders = this.physics.add.group({ defaultKey: 'mythic_speeder', maxSize: 2, runChildUpdate: true });
        this.immortalityKeys = this.physics.add.group({ defaultKey: 'immortality_keys', maxSize: 2, runChildUpdate: true });

        this.xRouters = this.physics.add.group({ defaultKey: 'x_router', maxSize: 2, runChildUpdate: true });
        this.hoodOrnaments = this.physics.add.group({ defaultKey: 'hood_ornament', maxSize: 2, runChildUpdate: true });
        this.treadBeacons = this.physics.add.group({ defaultKey: 'tread_beacon', maxSize: 2, runChildUpdate: true });
        this.heavyTransports = this.physics.add.group({ defaultKey: 'heavy_transport', maxSize: 1, runChildUpdate: true });

        // Tractor Budget
        this.budgetDatapads = this.physics.add.group({ defaultKey: 'budget_datapad', maxSize: 2, runChildUpdate: true });
        this.ghostTractors = this.physics.add.group({ defaultKey: 'tractor', maxSize: 10, runChildUpdate: true });

        // Diplomatic Cargo
        this.diplomaticEscorts = this.physics.add.group({ defaultKey: 'diplomatic_escort', maxSize: 2, runChildUpdate: true });
        this.spiceCanisters = this.physics.add.group({ defaultKey: 'spice_canister', maxSize: 5, runChildUpdate: true });

        // Project Mechanics
        this.phantomCloners = this.physics.add.group({ defaultKey: 'phantom_cloner', maxSize: 2, runChildUpdate: true });
        this.beskarBadges = this.physics.add.group({ defaultKey: 'beskar_badge', maxSize: 2, runChildUpdate: true });
        this.cacMercenaries = this.physics.add.group({ defaultKey: 'cac_mercenary', runChildUpdate: true });
        this.bicPens = this.physics.add.group({ defaultKey: 'bic_pen', maxSize: 2, runChildUpdate: true });

        // Azure Condensate
        this.azureCondensates = this.physics.add.group({ defaultKey: 'azure_condensate', maxSize: 2, runChildUpdate: true });
        this.bicSaberBlades = this.physics.add.group({ defaultKey: 'bic_saber_blade', runChildUpdate: true });
        this.bananasSaberItems = this.physics.add.group({ defaultKey: 'bananas_saber', maxSize: 2, runChildUpdate: true });
        this.orbitingBananasSabers = this.physics.add.group({ defaultKey: 'bananas_saber', runChildUpdate: true });
        this.privatizationSparks = this.physics.add.group({ defaultKey: 'privatization_spark', maxSize: 2, runChildUpdate: true });

        // Festive Acolyte & Martyr Mechanics
        this.orthodoxRelics = this.physics.add.group({ defaultKey: 'orthodox_relic', maxSize: 2, runChildUpdate: true });
        this.festiveAcolytes = this.physics.add.group({ defaultKey: 'festive_acolyte', runChildUpdate: true });
        this.fallacyPulses = this.physics.add.group({ defaultKey: 'fallacy_pulse', runChildUpdate: true });
        this.assassinDaggers = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'assassin_dagger', maxSize: 5, runChildUpdate: true });

        // Phantom Commando Mechanics
        this.shadowMedals = this.physics.add.group({ defaultKey: 'shadow_medal', maxSize: 2, runChildUpdate: true });
        this.shadowCommandos = this.physics.add.group({ defaultKey: 'shadow_commando', runChildUpdate: true });
        this.shadowBlasters = this.physics.add.group({ defaultKey: 'shadow_blaster', runChildUpdate: true });

        this.consularSeals = this.physics.add.group({ defaultKey: 'consular_seal', maxSize: 2, runChildUpdate: true });
        this.analogReceipts = this.physics.add.group({ defaultKey: 'analog_receipt', runChildUpdate: true });

        this.corruptedDatacrons = this.physics.add.group({ defaultKey: 'corrupted_datacron', maxSize: 2, runChildUpdate: true });
        this.glitchFragments = this.physics.add.group({ defaultKey: 'glitch_fragment', runChildUpdate: true });
        this.blockadeShips = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'blockade_ship', runChildUpdate: true });
        this.centennialSeals = this.physics.add.group({ defaultKey: 'centennial_seal', maxSize: 2, runChildUpdate: true });
        this.forgedPasses = this.physics.add.group({ defaultKey: 'forged_pass', maxSize: 2, runChildUpdate: true });

        this.desertStriders = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'desert_strider', runChildUpdate: true });
        this.inquisitorHolocrons = this.physics.add.group({ defaultKey: 'inquisitor_holocron', maxSize: 2, runChildUpdate: true });
        this.creditChips = this.physics.add.group({ defaultKey: 'credit_chip', maxSize: 2, runChildUpdate: true });
        this.fateCores = this.physics.add.group({ defaultKey: 'fate_core', maxSize: 1, runChildUpdate: true });
        this.rogueInquisitors = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'rogue_inquisitor', runChildUpdate: true });
        this.dimensionTears = this.physics.add.group({ defaultKey: 'dimension_tear', maxSize: 2, runChildUpdate: true });

        this.breachTokens = this.physics.add.group({ defaultKey: 'breach_token', maxSize: 2, runChildUpdate: true });
        this.swarmDrones = this.physics.add.group({ defaultKey: 'swarm_drone', runChildUpdate: true });

        this.ancientScrolls = this.physics.add.group({ defaultKey: 'ancient_scroll', maxSize: 2, runChildUpdate: true });
        this.spectralCounts = this.physics.add.group({ defaultKey: 'spectral_count', runChildUpdate: true });

        this.councilPodiums = this.physics.add.group({ defaultKey: 'council_podium', maxSize: 2, runChildUpdate: true });
        this.debatePods = this.physics.add.group({ defaultKey: 'debate_pod', runChildUpdate: true });

        // Initialize 89k Enigma Groups
        this.phantomCheques = this.physics.add.group({ defaultKey: 'phantom_cheque', maxSize: 2, runChildUpdate: true });
        this.galacticAuditors = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'galactic_auditor', maxSize: 1, runChildUpdate: true });

        // Initialize Outpost Group
        this.ipirangaStations = this.physics.add.group({ defaultKey: 'ipiranga_station', maxSize: 2, runChildUpdate: true });

        // Initialize Fiscal Paradise & Militia Enforcer Groups
        this.offshoreAccounts = this.physics.add.group({ defaultKey: 'offshore_account', maxSize: 2, runChildUpdate: true });
        this.taxHavenShields = this.physics.add.group({ defaultKey: 'tax_haven_shield', maxSize: 3, runChildUpdate: true });
        this.unreportedAssets = this.physics.add.group({ defaultKey: 'unreported_assets', runChildUpdate: true });

        this.militiaBadges = this.physics.add.group({ defaultKey: 'militia_badge', maxSize: 2, runChildUpdate: true });
        this.militiaEnforcers = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'militia_enforcer', maxSize: 2, runChildUpdate: true });

        // Initialize Memory Mechanic Groups
        this.phantomLedgers = this.physics.add.group({ defaultKey: 'phantom_ledger', maxSize: 2, runChildUpdate: true });
        this.phantomDroids = this.physics.add.group({ defaultKey: 'phantom_droid', runChildUpdate: true });
        this.protocolBadges = this.physics.add.group({ defaultKey: 'protocol_badge', maxSize: 2, runChildUpdate: true });
        this.gravediggerShovels = this.physics.add.group({ defaultKey: 'gravedigger_shovel', maxSize: 2, runChildUpdate: true });
        this.spaceTombstones = this.physics.add.group({ defaultKey: 'space_tombstone', maxSize: 20, runChildUpdate: true });
        this.logisticsCompasses = this.physics.add.group({ defaultKey: 'logistics_compass', maxSize: 2, runChildUpdate: true });
        this.syndicateContracts = this.physics.add.group({ defaultKey: 'syndicate_contract', maxSize: 2, runChildUpdate: true });
        this.syndicateCruisers = this.physics.add.group({ classType: Phaser.Physics.Arcade.Sprite, defaultKey: 'syndicate_cruiser', maxSize: 2, runChildUpdate: true });
        this.thermalSkillets = this.physics.add.group({ defaultKey: 'thermal_skillet', maxSize: 2, runChildUpdate: true });
        this.bactaPouches = this.physics.add.group({ defaultKey: 'bacta_pouch', maxSize: 2, runChildUpdate: true });
        this.arborealKybers = this.physics.add.group({ defaultKey: 'holocron', maxSize: 2, runChildUpdate: true });
        this.cyanDrones = this.physics.add.group({ defaultKey: 'wingman', maxSize: 2, runChildUpdate: true });
        this.magentaDrones = this.physics.add.group({ defaultKey: 'wingman', maxSize: 2, runChildUpdate: true });
        this.cyanLasers = this.physics.add.group({ classType: Phaser.Physics.Arcade.Image, defaultKey: 'bullet', maxSize: 20, runChildUpdate: true });
        this.magentaLasers = this.physics.add.group({ classType: Phaser.Physics.Arcade.Image, defaultKey: 'bullet', maxSize: 40, runChildUpdate: true });

        this.residentialKeycards = this.physics.add.group({ defaultKey: 'residential_keycard', maxSize: 2, runChildUpdate: true });
        this.watchTurrets = this.physics.add.group({ defaultKey: 'watch_turret', maxSize: 4, runChildUpdate: true });
        this.turretLasers = this.physics.add.group({ defaultKey: 'turret_laser', maxSize: 40, runChildUpdate: true });

        this.realEstateDeeds = this.physics.add.group({ defaultKey: 'real_estate_deed', maxSize: 2, runChildUpdate: true });
        this.physicalCredits = this.physics.add.group({ defaultKey: 'physical_credit', maxSize: 100, runChildUpdate: true });

        // Initialize new groups
        this.secretBudgets = this.physics.add.group({ defaultKey: 'secret_budget', maxSize: 2, runChildUpdate: true });
        this.shadowDossiers = this.physics.add.group({ defaultKey: 'shadow_dossier', maxSize: 2, runChildUpdate: true });
        this.wipedHdds = this.physics.add.group({ defaultKey: 'wiped_hdd', maxSize: 2, runChildUpdate: true });
        this.blankTapes = this.physics.add.group({ defaultKey: 'blank_tape', maxSize: 10, runChildUpdate: true });
        this.bananasSabers = this.physics.add.group({ defaultKey: 'bananas_saber', maxSize: 3, runChildUpdate: true });
        this.activeBananaSabers = this.physics.add.group({ defaultKey: 'bananas_saber', runChildUpdate: true });
        this.intelProbes = this.physics.add.group({ defaultKey: 'intel_probe', runChildUpdate: true });
        this.chronoWatches = this.physics.add.group({ defaultKey: 'chrono_watch', maxSize: 2, runChildUpdate: true });


        // Cetacean Groups
        this.nebulaWhales = this.physics.add.group({ defaultKey: 'nebula_whale', maxSize: 1, runChildUpdate: true });
        this.wardenShips = this.physics.add.group({ defaultKey: 'warden_ship', maxSize: 5, runChildUpdate: true });
        this.kyberAmbers = this.physics.add.group({ defaultKey: 'kyber_amber', maxSize: 3, runChildUpdate: true });

        // Vermifuge & Ledger
        this.kyloroCrystals = this.physics.add.group({ defaultKey: 'kyloro_crystal', maxSize: 5, runChildUpdate: true });
        this.opaqueDatacards = this.physics.add.group({ defaultKey: 'opaque_datacard', maxSize: 5, runChildUpdate: true });
        this.infiniteLedgerItems = this.physics.add.group({ defaultKey: 'infinite_ledger_item', maxSize: 3, runChildUpdate: true });

        this.unknownSaucers = this.physics.add.group({ defaultKey: 'unknown_saucer', maxSize: 2, runChildUpdate: true });

        // New Mechanics
        this.coreTreats = this.physics.add.group({ defaultKey: 'core_treat', maxSize: 2, runChildUpdate: true });
        this.rustyJeeps = this.physics.add.group({ defaultKey: 'rusty_jeep', maxSize: 2, runChildUpdate: true });
        this.microSpores = this.physics.add.group({ defaultKey: 'micro_spore', maxSize: 2, runChildUpdate: true });

        // Armament Directive Mechanics
        this.legumeCrates = this.physics.add.group({ defaultKey: 'legume_crate', maxSize: 2, runChildUpdate: true });
        this.civilianBlasters = this.physics.add.group({ defaultKey: 'civilian_blaster', runChildUpdate: true });

        // Astro Maintenance
        this.paintCans = this.physics.add.group({ defaultKey: 'astral_paint_can', maxSize: 3, runChildUpdate: true });
        this.maintenanceDrones = this.physics.add.group({ defaultKey: 'maintenance_drone', maxSize: 6, runChildUpdate: true });
        this.laserCurbs = this.physics.add.group({ defaultKey: 'laser_curb', maxSize: 150, runChildUpdate: true });

        // Carp Protocol
        this.royalCarps = this.physics.add.group({ defaultKey: 'royal_carp', maxSize: 3, runChildUpdate: true });
        this.monCarps = this.physics.add.group({ defaultKey: 'mon_carp', maxSize: 3, runChildUpdate: true });
        this.goldenCredits = this.physics.add.group({ defaultKey: 'golden_credit', maxSize: 50, runChildUpdate: true });

        // Echo Chamber
        this.echoRouters = this.physics.add.group({ defaultKey: 'echo_router', maxSize: 3, runChildUpdate: true });
        this.botDronesGroup = this.physics.add.group({ defaultKey: 'bot_drone', maxSize: 30, runChildUpdate: true });
        this.untraceableShips = this.physics.add.group({ defaultKey: 'untraceable_ship', maxSize: 2, runChildUpdate: true });
        this.cartelJewels = this.physics.add.group({ defaultKey: 'cartel_jewel', maxSize: 2, runChildUpdate: true });
        this.customsInquisitors = this.physics.add.group({ defaultKey: 'customs_inquisitor', maxSize: 2, runChildUpdate: true });
        this.ceilingBreakers = this.physics.add.group({ defaultKey: 'ceiling_breaker', maxSize: 2, runChildUpdate: true });
        this.debtTokens = this.physics.add.group({ defaultKey: 'debt_token', maxSize: 50, runChildUpdate: true });
        this.esotericCompasses = this.physics.add.group({ defaultKey: 'esoteric_compass', maxSize: 2, runChildUpdate: true });

        this.cabinetDossiers = this.physics.add.group({ defaultKey: 'cabinet_dossier', maxSize: 2, runChildUpdate: true });
        this.shadowClones = this.physics.add.group({ defaultKey: 'player', maxSize: 3, runChildUpdate: true });


        // Boss
        this.boss = this.physics.add.sprite(-1000, -1000, 'boss');
        this.boss.setVisible(false);
        this.boss.setDepth(50);

        // Inputs
        this.cursors = this.input.keyboard!.createCursorKeys();
        this.shiftKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);
        this.titanKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.T);
        this.sosKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.L);
        this.input.on('pointermove', (pointer: any) => {
            if (pointer.isDown && this.player.active) {
                this.physics.moveToObject(this.player, pointer, 400);
            }
        });

        // UI
        this.creditsText = buildHudFrame(this);
        this.scoreText = this.add.text(16, 10, 'SCORE: 0', textStyle(28, COLORS.yellow)).setDepth(20);

        const stanceButton = this.add.image(this.scale.width - 60, 50, 'stance_icon').setInteractive().setDepth(20);
        this.stanceText = this.add.text(this.scale.width - 120, 80, 'LIBERTY', { fontSize: '16px', color: '#00ff00', fontStyle: 'bold', stroke: '#000000', strokeThickness: 2 }).setOrigin(1, 0).setDepth(20);
        stanceButton.on('pointerdown', () => this.toggleStance());
        this.input.keyboard!.on('keydown-SPACE', () => this.toggleStance());

        buildPauseButton(this, () => this.pauseRun());

        // Decree
        const decreeButton = this.add.image(60, 120, 'decree_scroll').setInteractive().setDepth(20).setScale(0.8);
        decreeButton.on('pointerdown', () => this.activateForceDecree());
        this.input.keyboard!.on('keydown-E', () => this.activateForceDecree());

        // Holographic Decoy Trigger
        this.input.keyboard!.on('keydown-C', () => {
            if (!this.activeDecoy && this.truthMeter >= 20) {
                this.truthMeter -= 20;
                this.activeDecoy = DecoyService.spawnDecoy(this, this.player);
            }
        });

        // Thermal Pill (Chloro-Grenade) Trigger
        this.input.keyboard!.on('keydown-F', () => {
            if (this.fuelCount > 0) {
                this.fuelCount--;
                const pill = this.thermalPills.get(this.player.x, this.player.y + 40, 'thermal_pill');
                if (pill) {
                    pill.setActive(true);
                    pill.setVisible(true);
                    pill.setVelocityY(200); // Drop downwards
                    this.createFloatingText(this.player.x, this.player.y, "PILL DEPLOYED!", '#ffff00', 16);

                    this.time.delayedCall(2000, () => {
                        if (pill.active) {
                            NoveltyService.detonatePill(this, pill, this.gasClouds);
                        }
                    });
                }
            }
        });

        // Bars
        this.creditsBarFill = this.add.rectangle(16, 46, 0, 20, COLORS.blueLight).setOrigin(0).setDepth(20);
        this.truthBarFill = this.add.rectangle(16, 76, 0, 12, COLORS.yellow).setOrigin(0).setDepth(20);
        this.polarizationBar = this.add.graphics().setDepth(20);
        this.comboText = this.add.text(this.scale.width - 20, 80, '', { fontSize: '32px', color: '#ffff00', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4 }).setOrigin(1, 0).setDepth(20);

        // UI overlay for Echo Chamber
        this.echoChamberOverlay = this.add.rectangle(this.scale.width / 2, this.scale.height / 2, this.scale.width, this.scale.height, 0xff0000, 0);
        this.echoChamberOverlay.setDepth(19);
        this.echoChamberOverlay.setStrokeStyle(10, 0xff0000, 0);

        // Timers
        this.enemyTimer = this.time.addEvent({ delay: 1000, callback: this.spawnEnemy, callbackScope: this, loop: true });
        this.time.addEvent({ delay: 45000, callback: () => SeismicService.triggerAnomaly(this, this.seismicBeams), loop: true });
        this.decreeTimer = this.time.addEvent({ delay: 60000, callback: this.issueDecree, callbackScope: this, loop: true });

        // Collisions
        this.physics.add.overlap(this.player, this.holoGestures, (player: any, item: any) => { item.destroy(); GestureArtilleryService.activate(this, player, this.activeHoloHands); }, undefined, this);
        this.physics.add.overlap(this.kineticPulses, this.enemies, (pulse: any, enemy: any) => { GestureArtilleryService.hitEnemy(this, pulse, enemy); }, undefined, this);
        const gestureTargetGroups = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders];
        gestureTargetGroups.forEach(group => {
            this.physics.add.overlap(this.kineticPulses, group, (pulse: any, proj: any) => { proj.destroy(); }, undefined, this);
        });
        this.physics.add.overlap(this.kineticPulses, this.boss, (pulse: any, boss: any) => { pulse.destroy(); this.bossHit(2); }, undefined, this);

        this.physics.add.overlap(this.bullets, this.enemies, this.hitEnemy, undefined, this);
        this.physics.add.overlap(this.broadcastWaves, this.enemies, (wave: any, enemy: any) => SatelliteService.hitEnemy(this, wave, enemy), undefined, this);
        this.physics.add.overlap(this.broadcastWaves, [this.fakeNewsGroup, this.gavels, this.rockets, this.taxOrbs], (wave: any, proj: any) => SatelliteService.hitProjectile(this, wave, proj), undefined, this);
        this.physics.add.overlap(this.bullets, this.togas, this.hitEnemy, undefined, this);
        this.physics.add.overlap(this.player, this.analogPrinters, (player: any, item: any) => { item.destroy(); AnalogAuditService.activate(this, player, this.auditReceipts); }, undefined, this);
        this.physics.add.overlap(this.player, this.creditRelays, (player: any, item: any) => { item.destroy(); InstantCreditService.activate(this, player, this.enemies); }, undefined, this);
        this.physics.add.overlap(this.bullets, this.diplomaticEscorts, (bullet: any, escort: any) => { DiplomaticCargoService.hitEscort(this, escort, bullet, this.spiceCanisters); }, undefined, this);
        this.physics.add.overlap(this.player, this.spiceCanisters, (player: any, canister: any) => { DiplomaticCargoService.collectSpice(this, player, canister, this.enemies); }, undefined, this);


        this.physics.add.overlap(this.player, this.nauticalLanyards, (player: any, item: any) => { item.destroy(); AquaticVanguardService.activate(this, player); }, undefined, this);
        this.physics.add.overlap(this.waterWakes, this.enemies, (wake: any, enemy: any) => { AquaticVanguardService.hitEnemyWithWake(this, wake, enemy); }, undefined, this);

        this.physics.add.overlap(this.player, this.enemies, (player: any, enemy: any) => {
            CursedDraftService.handleOverlap(this, player, enemy, () => {
                if (enemy.getData('isGlitched')) {
                    RevisionismService.collectFragment(this, player, enemy);

                } else if (this.isImmortalMode) {
                    ImmortalityService.hitEnemyPiercing(this, player, enemy);
                } else if (this.isSpeederMode) {
                    SpeederService.hitEnemyPiercing(this, player, enemy);
                } else if (player.getData('isNiobiumCoated')) {
                    NiobiumService.crushEnemy(this, player, enemy);
                } else {
                    if (this.isUntraceable) {
                        UntraceableShipService.hitEnemyPiercing(this, player, enemy);
                    } else {
                        this.hitPlayer(player, enemy);
                    }
                }
            });
        }, undefined, this);
        this.physics.add.overlap(this.player, this.powerups, this.collectPowerUp, undefined, this);
        this.physics.add.overlap(this.player, this.satelliteDishes, (player: any, item: any) => { item.destroy(); SatelliteService.activate(this, player, this.broadcasterDrones); }, undefined, this);
        this.physics.add.overlap(this.player, this.soundwaves, (player: any, wave: any) => { if (this.isCarbonite) { CarboniteService.handleDeflection(this, player, wave); } else { SurpriseService.hitSoundwave(this, player, wave); } }, undefined, this);
        this.physics.add.overlap(this.tractors, this.enemies, (tractor: any, enemy: any) => this.hitEnemy(tractor, enemy), undefined, this);
        this.physics.add.overlap(this.player, this.niobiumGroup, this.collectNiobium, undefined, this);
        this.physics.add.overlap(this.player, this.cartelJewels, (player: any, item: any) => { CursedJewelService.collectJewel(this, player, item, this.customsInquisitors); }, undefined, this);
        this.physics.add.overlap(this.player, this.customsInquisitors, (player: any, inquisitor: any) => { CursedJewelService.hitInquisitor(this, player, inquisitor); }, undefined, this);
        this.physics.add.overlap(this.player, this.esotericCompasses, (player: any, compass: any) => { compass.destroy(); SecretOrderService.activate(this, player, this.enemies); }, undefined, this);

        this.physics.add.overlap(this.player, this.cabinetDossiers, (player: any, item: any) => { item.destroy(); ShadowCabinetService.activate(this, player, this.shadowClones); }, undefined, this);
        this.physics.add.overlap(this.shadowClones, [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders], (clone: any, proj: any) => { ShadowCabinetService.hitClone(this, clone, proj); }, undefined, this);

        this.physics.add.overlap(this.player, this.phantomCloners, (player: any, item: any) => { item.destroy(); PhantomClonerService.activate(this, player); }, undefined, this);

        // Fiscal Breach Collisions
        this.physics.add.overlap(this.player, this.ceilingBreakers, (player: any, item: any) => {
            item.destroy();
            FiscalBreachService.activate(this, player);
        }, undefined, this);

        this.physics.add.overlap(this.player, this.debtTokens, (player: any, token: any) => {
            FiscalBreachService.collectDebtToken(this, player, token);
        }, undefined, this);
        this.physics.add.overlap(this.player, this.quadrantMapGroup, (player: any, item: any) => { item.destroy(); FourLinesService.triggerFourLines(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.fuelGroup, this.collectFuel, undefined, this);
        this.physics.add.overlap(this.player, this.milkGroup, this.collectRation, undefined, this);
        this.physics.add.overlap(this.player, this.ballotGroup, this.collectBallot, undefined, this);
        this.physics.add.overlap(this.player, this.penGroup, this.collectPen, undefined, this);
        this.physics.add.overlap(this.player, this.saberItems, this.collectSaberItem, undefined, this);
        this.physics.add.overlap(this.saberSprite, this.enemies, this.hitSaber, undefined, this);
        this.physics.add.overlap(this.player, this.briefcases, this.collectBriefcase, undefined, this);
        this.physics.add.overlap(this.player, this.orangeDrones, this.collectOrangeDrone, undefined, this);
        this.physics.add.overlap(this.player, this.rainDrops, this.hitRain, undefined, this);
        this.physics.add.overlap(this.player, this.emas, this.hitEmaWithPlayer, undefined, this);
        this.physics.add.overlap(this.enemies, this.emas, this.hitEmaWithEnemy, undefined, this);
        this.physics.add.overlap(this.player, this.redTape, this.hitRedTape, undefined, this);
        this.physics.add.collider(this.player, this.sacredTires, this.hitSacredTire, undefined, this);
        this.physics.add.overlap(this.player, this.patriotTrucks, this.hitPatriotTruck, undefined, this);
        this.physics.add.overlap(this.player, this.bluePills, this.collectBluePill, undefined, this);

        // Astrology Collisions
        this.physics.add.overlap(this.player, this.astralPipes, (player: Phaser.Physics.Arcade.Sprite, item: Phaser.Physics.Arcade.Sprite) => { item.destroy(); AstrologyService.activatePhilosopher(this, player, this.spectralPhilosophers); }, undefined, this);

        // New Features Collisions
        this.physics.add.overlap(this.player, this.patriotCells, (player: any, item: any) => { item.destroy(); PatriotCellService.activateBeacon(this, player, this.enemies); }, undefined, this);
        this.physics.add.overlap(this.player, this.slicerDatapads, (player: any, item: any) => { item.destroy(); RebellionService.activateMindTrick(this, player, this.enemies); }, undefined, this);
        this.physics.add.overlap(this.player, this.tentPowerups, (player: any, item: any) => { item.destroy(); RebellionService.deployRebelCamp(this, player, this.rebelCamps); }, undefined, this);
        this.physics.add.overlap(this.enemies, this.enemies, (e1: any, e2: any) => {
            if (e1.active && e2.active) {
                if (e1.getData('isHacked') && !e2.getData('isHacked')) {
                    e1.destroy(); e2.destroy();
                    this.score += 300 * (this.isInvertedDimension ? 3 : 1);
                    this.createFloatingText(e1.x, e1.y, "HACKER CLASH!", '#00ff00');
                } else if (!e1.getData('isHacked') && e2.getData('isHacked')) {
                    e1.destroy(); e2.destroy();
                    this.score += 300 * (this.isInvertedDimension ? 3 : 1);
                    this.createFloatingText(e1.x, e1.y, "HACKER CLASH!", '#00ff00');
                }
            }
        }, undefined, this);
        this.physics.add.overlap(this.seismicBeams, this.enemies, (beam: any, enemy: any) => SeismicService.hitEnemy(this, beam, enemy), undefined, this);
        this.physics.add.overlap(this.seismicBeams, this.player, (beam: any, player: any) => SeismicService.hitPlayer(this, beam, player), undefined, this);
        this.physics.add.overlap(this.player, this.serums, (player: any, item: any) => this.collectSerum(player, item), undefined, this);
        this.physics.add.overlap(this.player, this.cloaks, (player: any, item: any) => this.collectCloak(player, item), undefined, this);
        this.physics.add.overlap(this.player, this.rogueBlades, (player: any, item: any) => this.hitRogueBlade(player, item), undefined, this);
        this.physics.add.overlap(this.player, this.flashdrives, (player: any, item: any) => this.collectFlashdrive(player, item), undefined, this);

        // Holo-Tire Overlaps
        this.physics.add.overlap(this.player, this.holoProjectors, (player: any, item: any) => { item.destroy(); HoloTireService.activate(this, player, this.holoTires); }, undefined, this);
        this.physics.add.overlap(this.holoTires, this.enemies, (tire: any, enemy: any) => { HoloTireService.hitEnemyWithNote(this, tire, enemy); }, undefined, this);
        this.physics.add.overlap(this.anthemNotes, this.enemies, (note: any, enemy: any) => { HoloTireService.hitEnemyWithNote(this, note, enemy); }, undefined, this);

        this.physics.add.overlap(this.player, this.goldenFaucets, this.collectGoldenFaucet, undefined, this);
        this.physics.add.overlap(this.player, this.cloroPills, (player: any, pill: any) => { pill.destroy(); CloroShieldService.activate(this, player); }, undefined, this);
        this.physics.add.overlap(this.enemies, this.goldenDrops, (enemy: any, drop: any) => { GoldenFaucetService.hitEnemy(this, drop as Phaser.Physics.Arcade.Sprite, enemy); }, undefined, this);

        this.physics.add.overlap(this.player, this.pizzaSlices, (p, slice) => PizzaTruceService.collectSlice(this, p as any, slice as any));

        this.physics.add.overlap(this.player, this.pizzaBoxes, (p, box) => { box.destroy(); PizzaTruceService.activate(this, p as any, this.pizzaSlices, [this.enemies, this.togas, this.unknownSaucers, this.heavyTransports, this.nebulaWhales], (this as any).enemyProjectiles); });

        this.physics.add.overlap(this.player, this.highGrounds, (p, hg) => { hg.destroy(); HighGroundService.activate(this, p as any); });

        this.physics.add.overlap(this.player, this.carboniteBlocks, this.collectCarbonite, undefined, this);
        this.physics.add.overlap(this.player, this.draftDecrees, (player: any, item: any) => { item.destroy(); CursedDraftService.activate(this, player, this.enemies); }, undefined, this);
        this.physics.add.overlap(this.player, this.centennialSeals, (player: any, item: any) => { item.destroy(); CentennialService.activate(this, player); }, undefined, this);
        this.physics.add.overlap(this.mythicDrops, this.enemies, (drop: any, enemy: any) => GoldenShowerService.hitEnemy(this, drop, enemy), undefined, this);
        this.physics.add.overlap(this.mythicDrops, this.crimsonLeviathans, (drop: any, enemy: any) => GoldenShowerService.hitEnemy(this, drop, enemy), undefined, this);
        this.physics.add.overlap(this.player, this.aidBoxes, (player: any, item: any) => { item.destroy(); EmergencyAidService.activate(this, player, this.mythicDrops); }, undefined, this);

        // Deflection for Carbonite
        this.physics.add.overlap(this.player, this.fakeNewsGroup, (player: any, fn: any) => {
            if (this.isCarbonite) { CarboniteService.handleDeflection(this, player, fn); } else { this.hitPlayer(player, fn); }
        }, undefined, this);
        this.physics.add.overlap(this.player, this.gavels, (player: any, gavel: any) => {
            if (this.isCarbonite) { CarboniteService.handleDeflection(this, player, gavel); } else { this.hitPlayer(player, gavel); }
        }, undefined, this);
        this.physics.add.overlap(this.player, this.tractorModules, (player: any, item: any) => this.collectTractorModule(player, item), undefined, this);
        this.physics.add.overlap(this.player, this.teflonCoatings, (player: any, item: any) => { item.destroy(); TeflonService.activate(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.motorcycleKeys, (player: any, item: any) => { item.destroy(); MotorcadeService.activate(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.goldenCompasses, (player: any, item: any) => this.collectCompass(player, item), undefined, this);
        this.physics.add.overlap(this.bullets, this.supremeCapes, this.hitEnemy, undefined, this);
        this.physics.add.overlap(this.player, this.supremeCapes, (player: any, cape: any) => { if (this.isCarbonite) { CarboniteService.handleDeflection(this, player, cape); } else { this.hitPlayer(player, cape); } }, undefined, this);
        this.physics.add.overlap(this.player, this.gagOrders, (player: any, order: any) => { if (this.isCarbonite) { CarboniteService.handleDeflection(this, player, order); } else { this.hitGagOrder(player, order); } }, undefined, this);
        this.physics.add.overlap(this.player, this.togas, (player: any, toga: any) => { if (this.isCarbonite) { CarboniteService.handleDeflection(this, player, toga); } else { this.hitPlayer(player, toga); } }, undefined, this);
        this.physics.add.overlap(this.player, this.restrainingBolts, (player: any, item: any) => { item.destroy(); RestrainingBoltService.activate(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.rebelHelmets, (player: any, item: any) => { item.destroy(); RebelHelmetService.activate(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.patriotHorns, this.collectHorn, undefined, this);
        this.physics.add.overlap(this.player, this.holocrons, this.collectHolocron, undefined, this);
        this.physics.add.overlap(this.player, this.rallyBeacons, (player: any, item: any) => { item.destroy(); PatriotStrikeService.triggerStrike(this, player, this.patriotStrikers); }, undefined, this);
        this.physics.add.overlap(this.patriotStrikers, this.enemies, (striker: any, enemy: any) => PatriotStrikeService.hitEnemy(striker, enemy, this), undefined, this);
        this.physics.add.overlap(this.bullets, this.truthMinistryShips, (bullet: any, ship: any) => TruthMinistryService.hitShip(this, ship, bullet), undefined, this);
        this.physics.add.overlap(this.player, this.truthMinistryShips, (player: any, ship: any) => { if (this.isCarbonite) { CarboniteService.handleDeflection(this, player, ship); } else { this.hitPlayer(player, ship); } }, undefined, this);
        // this.physics.add.overlap(this.player, this.mourningStars, this.collectMourningStar, undefined, this); // Not implemented yet
        this.physics.add.overlap(this.patriotStrikers, this.fakeNewsGroup, (striker: any, fn: any) => fn.destroy(), undefined, this);

        // Allocation Cruiser Collisions
        this.physics.add.overlap(this.player, this.allocationCruisers, (player: Phaser.Physics.Arcade.Sprite, cruiser: Phaser.Physics.Arcade.Sprite) => AllocationService.handlePlayerCollision(this, player, cruiser, this.enemies), undefined, this);
        this.physics.add.overlap(this.bullets, this.allocationCruisers, (bullet: Phaser.Physics.Arcade.Image, cruiser: Phaser.Physics.Arcade.Sprite) => AllocationService.handleBulletCollision(this, cruiser, bullet), undefined, this);
        this.physics.add.overlap(this.patriotStrikers, this.gavels, (striker: any, gavel: any) => gavel.destroy(), undefined, this);

        // Allegory Collisions
        this.physics.add.overlap(this.player, this.syntheticProteins, (player: any, item: any) => { item.destroy(); AllegoryService.triggerProteinTrap(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.orbitalChairs, (player: any, item: any) => { item.destroy(); AllegoryService.activateOrbitalChair(this, player, this.activeChairs); }, undefined, this);
        this.physics.add.overlap(this.activeChairs, this.enemies, (chair: any, enemy: any) => { this.hitEnemy(chair, enemy); }, undefined, this);
        this.physics.add.overlap(this.activeChairs, this.melonVanguards, (chair: any, vanguard: any) => { AllegoryService.hitMelonVanguard(this, vanguard); }, undefined, this);
        this.physics.add.overlap(this.player, this.classifiedArchives, (player: any, item: any) => { item.destroy(); AllegoryService.activateCenturySecrecy(this, player); }, undefined, this);
        this.physics.add.overlap(this.bullets, this.melonVanguards, (bullet: any, vanguard: any) => { bullet.destroy(); AllegoryService.hitMelonVanguard(this, vanguard); }, undefined, this);
        this.physics.add.overlap(this.player, this.melonVanguards, (player: any, vanguard: any) => { if (this.isCarbonite) { CarboniteService.handleDeflection(this, player, vanguard); } else { this.hitPlayer(player, vanguard); } }, undefined, this);
        this.physics.add.overlap(this.player, this.indomitableCores, (player: any, item: any) => { item.destroy(); IndomitableService.triggerIndomitableCore(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.liveBadges, (player: any, item: any) => { item.destroy(); HoloNetService.activate(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.drone01s, (player: any, item: any) => { item.destroy(); DroneStrikeService.activate(this, player, this.orbitalBeams); }, undefined, this);
        this.physics.add.overlap(this.orbitalBeams, this.enemies, (beam: any, enemy: any) => { DroneStrikeService.hitEnemy(this, beam, enemy); }, undefined, this);
        const allEnemyProjectiles = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders];
        allEnemyProjectiles.forEach(group => {
            this.physics.add.overlap(this.orbitalBeams, group, (beam: any, proj: any) => { proj.destroy(); }, undefined, this);
        });
        this.physics.add.overlap(this.player, this.kesselTruffles, (player, truffle: any) => {
            truffle.destroy();
            KesselTruffleService.activate(this, player, this.enemies, this.smuggledJewels);
        });

        this.physics.add.overlap(this.player, this.encryptedEnvelopes, (player, envelope: any) => {
            envelope.destroy();
            MicroTransactionService.activate(this, player, this.auditDrones);
        });

        this.physics.add.overlap(this.player, this.terracottaFilters, (player, filterItem: any) => {
            // Only trigger if it's the collectible item (falling, not immovable)
            if (!filterItem.body.immovable) {
                filterItem.destroy();
                ThermalFilterService.activate(this, player, this.terracottaFilters, this.truthWaters);
            }
        });

        this.physics.add.overlap(this.player, this.truthWaters, (player, water: any) => {
            ThermalFilterService.healPlayer(this, player, water);
        });

        this.physics.add.overlap(this.bullets, this.terracottaFilters, (laser: any, filter: any) => {
            if (filter.body.immovable) {
                laser.destroy();
            }
        });

        const enemyProjectiles = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders];
        enemyProjectiles.forEach(group => {
            this.physics.add.overlap(group, this.terracottaFilters, (laser: any, filter: any) => {
             if (filter.body.immovable) {
                 laser.destroy();
                 let hp = filter.getData('health') - 1;
                 if (hp <= 0) {
                     filter.destroy();
                 } else {
                     filter.setData('health', hp);
                 }
             }
        });
        });
        this.physics.add.overlap(this.player, this.smuggledJewels, (player: any, item: any) => { item.destroy(); IndomitableService.triggerSmuggledJewel(this, player, this.auditDrones); }, undefined, this);
        this.physics.add.overlap(this.player, this.auditDrones, (player: any, drone: any) => { IndomitableService.hitAuditDrone(this, player, drone); }, undefined, this);

        // Surprise Features Collisions
        this.physics.add.overlap(this.player, this.pixCrystals, (player: any, item: any) => { item.destroy(); EconomyService.triggerEconomicBoom(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.shadowCouncilTriggers, (player: any, item: any) => { item.destroy(); CouncilService.spawnShadowCouncil(this, player, this.cabinetDrones); }, undefined, this);
        this.physics.add.overlap(this.bullets, this.crimsonLeviathans, (projectile: any, leviathan: any) => { CrimsonService.hitLeviathan(this, leviathan, projectile); }, undefined, this);
        this.physics.add.overlap(this.bullets, this.triCores, (projectile: any, triCore: any) => { CrimsonService.hitTriCore(this, triCore, projectile); }, undefined, this);
        this.physics.add.overlap(this.player, this.taxOrbs, (player: any, orb: any) => { if (this.isCarbonite) { CarboniteService.handleDeflection(this, player, orb); } else { CrimsonService.hitPlayerTaxOrb(this, player, orb); } }, undefined, this);
        this.physics.add.overlap(this.player, this.triCores, (player: any, core: any) => { if (this.isCarbonite) { CarboniteService.handleDeflection(this, player, core); } else { this.hitPlayer(player, core); } }, undefined, this);
        this.physics.add.overlap(this.player, this.invisibleGrips, (player: any, item: any) => { item.destroy(); MarketForceService.activateGrip(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.fractionCores, (player: any, item: any) => { item.destroy(); FractionService.activate(this, player, this.fractionDrones); }, undefined, this);

        // New Mechanics Collisions
        this.physics.add.overlap(this.player, this.familyCrests, (player: any, item: any) => { item.destroy(); NumeralsService.activateSquad(this, player, this.numeralDrones); }, undefined, this);
        this.physics.add.overlap(this.numeralDrones, this.enemies, (drone: any, enemy: any) => { if (drone.getData('type') === 'ATTACK') this.hitEnemy(drone, enemy); }, undefined, this);

        this.physics.add.overlap(this.player, this.energyFences, (player: any, item: any) => { item.destroy(); EnergyFenceService.activateFence(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.activeBarricades, (player: any, item: any) => { /* Dummy overlap for type */ }, undefined, this);
        const deflectBarricade = (barricade: any, projectile: any) => BarricadeService.handleDeflection(this, barricade, projectile);
        const fenceProjectileGroups = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs];
        fenceProjectileGroups.forEach(group => {
            if (group) {
                this.physics.add.overlap(this.activeBarricades, group, deflectBarricade, undefined, this);
            }
        });

        this.physics.add.overlap(this.player, this.chancellorRibbons, (player: any, item: any) => { item.destroy(); ChancellorService.activateSash(this, player, this.enemies); }, undefined, this);

        this.physics.add.overlap(this.player, this.scrapPermits, (player: any, item: any) => {
            item.destroy();
            OrbitalExtensionService.activate(this, player, this.scrapTurrets);
        }, undefined, this);
        this.physics.add.overlap(this.player, this.resistanceBands, (player: any, item: any) => { item.destroy(); AthleticConditioningService.activate(this, player); }, undefined, this);
        this.physics.add.overlap(this.scrapTurrets, this.enemies, (turret: any, enemy: any) => { OrbitalExtensionService.handleHit(this, turret, enemy, this.player); }, undefined, this);
        const scrapProjectiles = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders];
        scrapProjectiles.forEach(group => {
            this.physics.add.overlap(this.scrapTurrets, group, (turret: any, proj: any) => {
                OrbitalExtensionService.handleHit(this, turret, proj, this.player);
            }, undefined, this);
        });

        // Space cattle logic
        this.physics.add.overlap(this.spaceCattleGroup, this.enemies, (cattle: any, enemy: any) => this.hitEnemyPiercing(cattle, enemy), undefined, this);
        this.physics.add.overlap(this.spaceCattleGroup, this.supremeCapes, (cattle: any, cape: any) => this.hitEnemyPiercing(cattle, cape), undefined, this);
        this.physics.add.overlap(this.spaceCattleGroup, this.fakeNewsGroup, (cattle: any, fn: any) => fn.destroy(), undefined, this);
        this.physics.add.overlap(this.spaceCattleGroup, this.gavels, (cattle: any, gavel: any) => gavel.destroy(), undefined, this);

        // New Mechanic Collisions
        this.physics.add.overlap(this.player, this.biometricScanners, (player: any, item: any) => { item.destroy(); PhantomElectorService.activate(this, player, this.phantomElectors); }, undefined, this);
        this.physics.add.overlap(this.player, this.spaceShrimps, (player: any, item: any) => {
            item.destroy();
            const allEnemies = [this.enemies, this.crimsonLeviathans, this.cabinetDrones, this.orangeDrones, this.melonVanguards, this.supremeCapes, this.auditDrones, this.siphonDrones];
            CrustaceanService.activate(this, player, allEnemies);
        }, undefined, this);
        this.physics.add.overlap(this.player, this.acaiBowls, (player: any, item: any) => { item.destroy(); SpectralAideService.activateAide(this, player, this.spectralAides); }, undefined, this);
        this.physics.add.overlap(this.player, this.pharmaTransmissions, (p, t) => PharmaTransmissionService.collectTransmission(this, p as any, t as any));
        this.physics.add.overlap(this.player, this.goulashRations, (player: any, item: any) => { item.destroy(); DiplomaticAsylumService.activate(this, player, this.diplomatDrones); }, undefined, this);
        const droneAbsorb = (drone: any, proj: any) => DiplomaticAsylumService.hitEnemyProjectile(this, drone, proj);
        this.physics.add.overlap(this.diplomatDrones, [this.gavels, this.rockets, this.fakeNewsGroup, this.stfProbes, this.taxOrbs, this.seismicBeams], droneAbsorb, undefined, this);


        this.physics.add.overlap(this.player, this.veteranBadges, (player: any, item: any) => { item.destroy(); VeteranService.applyVeteranBuff(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.swampNebulas, (player: any, nebula: any) => { VeteranService.applySwampDebuff(this, player, nebula); }, undefined, this);
        this.physics.add.overlap(this.player, this.flatDiscs, (player: any, item: any) => { item.destroy(); FlatGalaxyService.triggerFlatMode(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.tribunalWarrants, (player: any, item: any) => { item.destroy(); BanishedService.activateBanishment(this, player); }, undefined, this);
        this.physics.add.overlap(this.zealots, this.enemies, (zealot: any, enemy: any) => { BanishedService.hitEnemy(this, zealot, enemy); }, undefined, this);
        this.physics.add.overlap(this.zealots, this.boss, (zealot: any, boss: any) => { zealot.destroy(); this.bossHit(10); }, undefined, this);

        this.physics.add.overlap(this.player, this.proxyChips, (player: any, item: any) => { item.destroy(); ProxyService.activateProxy(this, player, this.proxyDrones); }, undefined, this);
        this.physics.add.overlap(this.player, this.vacationTickets, (player: any, item: any) => { item.destroy(); VacationService.activateVacation(this, player); }, undefined, this);

        this.physics.add.overlap(this.player, this.diplomaticBurgers, (player: any, item: any) => { item.destroy(); BurgerFlipperService.activate(this, player); }, undefined, this);
        const spatulaHitEnemy = (spatula: any, enemy: any) => BurgerFlipperService.hitEnemy(this, spatula, enemy);
        const enemyGroupsForSpatula = [this.enemies, this.crimsonLeviathans, this.cabinetDrones, this.orangeDrones, this.melonVanguards, this.auditDrones, this.siphonDrones];
        enemyGroupsForSpatula.forEach(group => {
             this.physics.add.overlap(this.thermalSpatulas, group, spatulaHitEnemy, undefined, this);
        });

        const absorbProjectile = (drone: any, proj: any) => ProxyService.hitProjectile(this, drone, proj);
        this.physics.add.overlap(this.proxyDrones, this.fakeNewsGroup, absorbProjectile, undefined, this);
        this.physics.add.overlap(this.proxyDrones, this.gavels, absorbProjectile, undefined, this);
        this.physics.add.overlap(this.proxyDrones, this.soundwaves, absorbProjectile, undefined, this);
        this.physics.add.overlap(this.proxyDrones, this.disinfoPulses, absorbProjectile, undefined, this);
        this.physics.add.overlap(this.proxyDrones, this.rockets, absorbProjectile, undefined, this);
        this.physics.add.overlap(this.proxyDrones, this.taxOrbs, absorbProjectile, undefined, this);
        this.physics.add.overlap(this.proxyDrones, this.gagOrders, absorbProjectile, undefined, this);

        this.physics.add.overlap(this.player, this.resonanceCrystals, (player: any, item: any) => { item.destroy(); ResonanceService.activate(this, player, this.resonanceDrones); }, undefined, this);
        this.physics.add.overlap(this.resonanceDrones, this.enemies, (drone: any, enemy: any) => this.hitEnemy(drone, enemy), undefined, this);
        this.physics.add.overlap(this.resonanceDrones, this.fakeNewsGroup, (drone: any, fn: any) => fn.destroy(), undefined, this);
        this.physics.add.overlap(this.resonanceDrones, this.gavels, (drone: any, gavel: any) => gavel.destroy(), undefined, this);

        this.physics.add.overlap(this.player, this.astralSignals, (player: any, item: any) => { item.destroy(); AstralSignalService.activate(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.binaryPrisms, (player: any, item: any) => { item.destroy(); BinaryAlignmentService.activate(this, player, this.cyanLasers, this.magentaLasers); }, undefined, this);

        // Car Wash Collisions
        this.physics.add.overlap(this.player, this.evidenceFolders, (player: any, item: any) => { item.destroy(); CarWashService.activate(this, player); }, undefined, this);

        this.physics.add.overlap(this.player, this.mythicSpeeders, (player: any, item: any) => { item.destroy(); SpeederService.activateSpeeder(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.immortalityKeys, (player: any, item: any) => { item.destroy(); ImmortalityService.activate(this, player); }, undefined, this);

        // Tractor Budget Collisions
        this.physics.add.overlap(this.player, this.budgetDatapads, (player: any, item: any) => { item.destroy(); TractorBudgetService.activate(this, player, this.ghostTractors); }, undefined, this);
        this.physics.add.overlap(this.ghostTractors, this.enemies, (tractor: any, enemy: any) => { TractorBudgetService.hitEnemy(this, tractor, enemy); }, undefined, this);

        // Project Mechanics Collisions
        this.physics.add.overlap(this.player, this.beskarBadges, (player: any, item: any) => { item.destroy(); BountyHunterService.activate(this, player, this.cacMercenaries); }, undefined, this);
        this.physics.add.overlap(this.cacMercenaries, this.enemies, (merc: any, enemy: any) => { BountyHunterService.hitEnemy(this, merc, enemy); }, undefined, this);
        this.physics.add.overlap(this.cacMercenaries, this.fakeNewsGroup, (merc: any, fn: any) => fn.destroy(), undefined, this);
        this.physics.add.overlap(this.cacMercenaries, this.gavels, (merc: any, gavel: any) => gavel.destroy(), undefined, this);

        this.physics.add.overlap(this.player, this.bicPens, (player: any, item: any) => { item.destroy(); ExecutivePenService.activate(this, player, this.bicSaberBlades); }, undefined, this);
        this.physics.add.overlap(this.bicSaberBlades, this.enemies, (blade: any, enemy: any) => { ExecutivePenService.hitEnemy(this, blade, enemy); }, undefined, this);
        this.physics.add.overlap(this.player, this.azureCondensates, (player: any, item: any) => { item.destroy(); AzureCondensateService.activate(this, player); }, undefined, this);
        this.physics.add.overlap(this.bicSaberBlades, this.fakeNewsGroup, (blade: any, fn: any) => fn.destroy(), undefined, this);
        this.physics.add.overlap(this.bicSaberBlades, this.gavels, (blade: any, gavel: any) => gavel.destroy(), undefined, this);

        // Bananas Saber Collisions
        this.physics.add.overlap(this.player, this.bananasSaberItems, (player: any, item: any) => { item.destroy(); BananaSaberService.activate(this, player, this.orbitingBananasSabers); }, undefined, this);
        const allTargets = [this.enemies, this.fakeNewsGroup, this.rockets, this.gavels, this.soundwaves, this.disinfoPulses, this.boss, this.blockadeShips, this.crimsonLeviathans, this.taxOrbs];
        allTargets.forEach((targetGroup: any) => {
            this.physics.add.overlap(this.orbitingBananasSabers, targetGroup, (saber: any, target: any) => { BananaSaberService.hitEnemyOrProjectile(this, saber, target); }, undefined, this);
        });

        this.physics.add.overlap(this.player, this.privatizationSparks, (player: any, item: any) => { item.destroy(); PrivatizationService.activate(this, player); }, undefined, this);

        this.physics.add.overlap(this.player, this.hoodOrnaments, (player: any, item: any) => { item.destroy(); TruckPatriotService.activate(this, player, this.heavyTransports); }, undefined, this);
        this.physics.add.overlap(this.player, this.heavyTransports, (player: any, truck: any) => { TruckPatriotService.handleOverlap(this, player, truck); }, undefined, this);
        this.physics.add.overlap(this.heavyTransports, this.enemies, (truck: any, enemy: any) => { TruckPatriotService.hitEnemy(this, truck, enemy); }, undefined, this);
        this.physics.add.overlap(this.player, this.opaqueDatacards, (player: any, item: any) => { item.destroy(); GagOrderService.activate(this, player, this.enemies); }, undefined, this);
        this.physics.add.overlap(this.player, this.infiniteLedgerItems, (player: any, item: any) => { item.destroy(); InfiniteLedgerService.activateLedger(this, player, this.auditDrones); }, undefined, this);

        this.physics.add.overlap(this.player, this.flashDrivePurges, (player: any, item: any) => { item.destroy(); FlashDrivePurgeService.activate(this, player, [this.fakeNewsGroup, this.gavels, this.stfProbes, this.debtTokens]); }, undefined, this);

        this.physics.add.overlap(this.player, this.treadBeacons, (player: any, item: any) => {
            item.destroy();
            RubberSignalService.activateSignal(this, player, this.treadBeacons, this.enemies); // Change to abduct enemies instead of fakeNews
        }, undefined, this);

        this.physics.add.overlap(this.heavyTransports, this.fakeNewsGroup, (transport: any, enemy: any) => {
            if (enemy.active) {
                enemy.destroy();
                this.score += 50 * (this.isInvertedDimension ? 3 : 1);
                if (this.scoreText) if (!((this as any).isCorporateCreditActive)) { this.scoreText.setText(`SCORE: ${this.score}`); }
            }
        }, undefined, this);

        // X-Signal (Starlink) Router overlap
        this.physics.add.overlap(this.player, this.xRouters, (player: any, item: any) => {
            item.destroy();
            const enemies = [this.truthMinistryShips, this.enemies, this.cabinetDrones, this.auditDrones, this.siphonDrones];
            const projectiles = [this.fakeNewsGroup, this.censorshipBars, this.gagOrders, this.taxOrbs];
            XSignalService.activate(this, player, enemies, projectiles);
        }, undefined, this);

        // Festive Acolyte & Martyr Mechanics Collisions
        this.physics.add.overlap(this.player, this.orthodoxRelics, (player: any, item: any) => { item.destroy(); FestiveAcolyteService.activate(this, player, this.festiveAcolytes); }, undefined, this);
        this.physics.add.overlap(this.fallacyPulses, this.enemies, (pulse: any, enemy: any) => { FestiveAcolyteService.hitEnemy(this, pulse, enemy); }, undefined, this);
        this.physics.add.overlap(this.fallacyPulses, this.boss, (pulse: any, boss: any) => { pulse.destroy(); this.bossHit(2); }, undefined, this); // Let acolyte hit boss a bit

        this.physics.add.overlap(this.player, this.assassinDaggers, (player: any, item: any) => { MartyrService.hitPlayer(this, player, item); }, undefined, this);

        // Phantom Commando Mechanics Collisions
        this.physics.add.overlap(this.player, this.shadowMedals, (player: any, item: any) => { item.destroy(); ShadowCommandoService.activate(this, player, this.shadowCommandos); }, undefined, this);

        this.physics.add.overlap(this.player, this.wipedHdds, (player: any, item: any) => { item.destroy(); MemoryWiperService.activate(this, player, this.enemies); }, undefined, this);
        this.physics.add.overlap(this.player, this.bananasSabers, (p, s) => {
            if ((s as any).active) {
                s.destroy();
                BananaSaberService.activate(this, p as any, this.activeBananaSabers);
            }
        });
        this.physics.add.overlap(this.activeBananaSabers, this.enemies, (saber: any, enemy: any) => BananaSaberService.hitEnemyOrProjectile(this, saber, enemy));
        this.physics.add.overlap(this.activeBananaSabers, this.disinfoPulses, (saber: any, proj: any) => BananaSaberService.hitEnemyOrProjectile(this, saber, proj));
        this.physics.add.overlap(this.activeBananaSabers, this.gavels, (saber: any, proj: any) => BananaSaberService.hitEnemyOrProjectile(this, saber, proj));
        this.physics.add.overlap(this.player, this.blankTapes, (player: any, item: any) => { MemoryWiperService.collectTape(this, player, item); }, undefined, this);
        this.physics.add.overlap(this.shadowBlasters, this.enemies, (blaster: any, enemy: any) => {
            ShadowCommandoService.hitEnemy(this, blaster, enemy);
            this.score += 150 * (this.isInvertedDimension ? 3 : 1); // Add score directly
            if (!((this as any).isCorporateCreditActive)) { this.scoreText.setText(`SCORE: ${this.score}`); }
        }, undefined, this);
        this.physics.add.overlap(this.shadowBlasters, this.boss, (blaster: any, boss: any) => {
            blaster.destroy(); // Blasters get destroyed on boss hit
            this.bossHit(5);
        }, undefined, this);
        this.physics.add.overlap(this.shadowBlasters, this.fakeNewsGroup, (blaster: any, fn: any) => { fn.destroy(); }, undefined, this);
        this.physics.add.overlap(this.shadowBlasters, this.gavels, (blaster: any, gavel: any) => { gavel.destroy(); }, undefined, this);

        this.physics.add.overlap(this.player, this.consularSeals, (player: any, item: any) => { item.destroy(); SanctuaryService.activate(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.analogReceipts, (player: any, receipt: any) => { OverrideService.collectReceipt(this, player, receipt); }, undefined, this);

        // Counterfeit & Avian Collisions
        this.physics.add.overlap(this.player, this.fateCores, (player: any, item: any) => { item.destroy(); FateCoreService.activate(this, player, [this.enemies, this.stfProbes, this.togas, this.crimsonLeviathans, this.cabinetDrones, this.auditDrones]); }, undefined, this);
        this.physics.add.overlap(this.player, this.forgedPasses, (player: any, item: any) => { item.destroy(); CounterfeitService.activateImmunity(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.creditChips, (player: any, item: any) => { item.destroy(); CorporateCreditService.activate(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.desertStriders, (player: any, strider: any) => { AvianService.handleCollision(this, player, strider); }, undefined, this);
        this.physics.add.overlap(this.player, this.inquisitorHolocrons, (player: any, item: any) => { item.destroy(); DefectorService.activate(this, player, this.rogueInquisitors); }, undefined, this);
        this.physics.add.overlap(this.rogueInquisitors, this.enemies, (inquisitor: any, enemy: any) => { if (!inquisitor.isBetrayer) this.hitEnemy(inquisitor, enemy); }, undefined, this);
        this.physics.add.overlap(this.player, this.rogueInquisitors, (player: any, inquisitor: any) => { if (inquisitor.isBetrayer) this.hitPlayer(player, inquisitor); }, undefined, this);
        this.physics.add.overlap(this.player, this.dimensionTears, (player: any, item: any) => { item.destroy(); DimensionService.activate(this); }, undefined, this);

        this.physics.add.overlap(this.player, this.breachTokens, (player: any, item: any) => {
            item.destroy();
            BreachProtocolService.activate(this, player, this.swarmDrones, this.stfProbes);
        }, undefined, this);

        this.physics.add.overlap(this.player, this.ancientScrolls, (player: any, item: any) => {
            item.destroy();
            const projectileGroups = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders];
            ElderStatesmanService.activateTruce(this, player, this.spectralCounts, this.enemies, projectileGroups);
        }, undefined, this);

        this.physics.add.overlap(this.player, this.councilPodiums, (player: any, podium: any) => {
            podium.destroy();
            SenateDebateService.activate(this, player, this.debatePods, this.enemies);
        }, undefined, this);

        this.physics.add.overlap(this.swarmDrones, this.enemies, (drone: any, enemy: any) => { BreachProtocolService.hitEnemy(this, drone, enemy); }, undefined, this);
        this.physics.add.overlap(this.swarmDrones, this.fakeNewsGroup, (drone: any, fn: any) => fn.destroy(), undefined, this);
        this.physics.add.overlap(this.swarmDrones, this.gavels, (drone: any, gavel: any) => gavel.destroy(), undefined, this);
        this.physics.add.overlap(this.swarmDrones, this.soundwaves, (drone: any, wave: any) => wave.destroy(), undefined, this);
        this.physics.add.overlap(this.swarmDrones, this.rockets, (drone: any, rocket: any) => rocket.destroy(), undefined, this);
        this.physics.add.overlap(this.player, this.stfProbes, (player: any, probe: any) => { if (this.isCarbonite) { CarboniteService.handleDeflection(this, player, probe); } else { this.hitPlayer(player, probe); } }, undefined, this);
        this.physics.add.overlap(this.bullets, this.stfProbes, this.hitEnemy, undefined, this);

        // Cetacean Collisions
        this.physics.add.overlap(this.player, this.nebulaWhales, (player: any, whale: any) => { CetaceanService.interact(this, player, whale, this.wardenShips, this.kyberAmbers); }, undefined, this);
        this.physics.add.overlap(this.player, this.kyberAmbers, (player: any, amber: any) => { CetaceanService.collectAmber(this, player, amber); }, undefined, this);
        this.physics.add.overlap(this.player, this.wardenShips, (player: any, ship: any) => { if (this.isCarbonite) { CarboniteService.handleDeflection(this, player, ship); } else { this.hitPlayer(player, ship); } }, undefined, this);

        // Vermifuge & Ledger Collisions
        this.physics.add.overlap(this.player, this.kyloroCrystals, (player: any, item: any) => { item.destroy(); VermifugeService.activateVermifuge(this, player); }, undefined, this);

        this.physics.add.overlap(this.player, this.unknownSaucers, (player: any, item: any) => { item.destroy(); UfoDisclosureService.activate(this, player); }, undefined, this);

        // Newer Mechanics Collisions
        this.physics.add.overlap(this.player, this.coreTreats, (player: any, item: any) => { item.destroy(); FamiliarService.triggerFamiliarMode(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.rustyJeeps, (player: any, item: any) => { item.destroy(); OverthrowService.triggerOverthrow(this, player); }, undefined, this);
        this.physics.add.overlap(this.player, this.microSpores, (player: any, item: any) => { item.destroy(); AnomalyService.triggerMinorAnomaly(this, player); }, undefined, this);

        // Armament Directive Overlap
        this.physics.add.overlap(this.player, this.legumeCrates, (player: any, item: any) => { item.destroy(); ArmamentDirectiveService.activate(this, player, this.civilianBlasters); }, undefined, this);

        // Physical Asset Overlaps
        this.physics.add.overlap(this.player, this.realEstateDeeds, (player: any, item: any) => {
            item.destroy();
            PhysicalAssetService.triggerCashLiquidation(this, player, this.physicalCredits);
        }, undefined, this);
        this.physics.add.overlap(this.player, this.physicalCredits, (player: any, item: any) => {
            item.destroy();
            this.score += 51;
            if (this.scoreText) if (!((this as any).isCorporateCreditActive)) { this.scoreText.setText(`SCORE: ${this.score}`); }
            this.truthMeter = Math.min(100, this.truthMeter + 1); // Slight heal
        }, undefined, this);

        // Astro Maintenance Overlaps
        this.physics.add.overlap(this.player, this.paintCans, (player: any, item: any) => { item.destroy(); AstroMaintenanceService.activate(this, player, this.maintenanceDrones); }, undefined, this);
        this.physics.add.overlap(this.enemies, this.laserCurbs, (enemy: any, item: any) => { this.hitEnemy(enemy, item); }, undefined, this);
        const projectileGroupsCurb = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders];
        projectileGroupsCurb.forEach(group => {
            this.physics.add.overlap(group, this.laserCurbs, (projectile: any, item: any) => { projectile.destroy(); }, undefined, this);
        });

        // Carp Protocol Overlaps
        this.physics.add.overlap(this.player, this.royalCarps, (player: any, item: any) => { item.destroy(); CarpProtocolService.activateProtocol(this, player, this.monCarps); }, undefined, this);
        this.physics.add.overlap(this.player, this.goldenCredits, (player: any, credit: any) => { CarpProtocolService.handlePlayerCollectsCredit(this, player, credit); }, undefined, this);
        const enemyProjectilesForCarp = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders];
        enemyProjectilesForCarp.forEach(group => {
            this.physics.add.overlap(this.monCarps, group, (carp: any, projectile: any) => { CarpProtocolService.handleCarpEatsProjectile(this, carp, projectile, this.goldenCredits); }, undefined, this);
        });

        // Echo Chamber Overlaps
        this.physics.add.overlap(this.player, this.echoRouters, (player: any, item: any) => { item.destroy(); EchoChamberService.activate(this, player, this.botDronesGroup); }, undefined, this);
        this.physics.add.overlap(this.botDronesGroup, this.enemies, (drone: any, enemy: any) => { EchoChamberService.handleCollision(this, drone, enemy); }, undefined, this);
        this.physics.add.overlap(this.player, this.untraceableShips, (player: any, item: any) => { item.destroy(); UntraceableShipService.activate(this, player); }, undefined, this);

        // New Mechanics Collisions
        this.physics.add.overlap(this.player, this.corruptedDatacrons, (player: any, item: any) => {
            item.destroy();
            const enemyGroups = [this.enemies, this.crimsonLeviathans, this.cabinetDrones, this.orangeDrones, this.melonVanguards, this.auditDrones, this.siphonDrones];
            RevisionismService.activate(this, player, enemyGroups);
        }, undefined, this);

        // --- Memory Mechanics Overlaps ---
        this.physics.add.overlap(this.player, this.phantomCheques, (player: any, item: any) => {
            item.destroy();
            EightyNineProtocolService.activate(this, player, this.goldenCredits, this.galacticAuditors);
        }, undefined, this);

        this.physics.add.overlap(this.player, this.galacticAuditors, (player: any, auditor: any) => {
             EightyNineProtocolService.hitPlayer(this, player, auditor);
        }, undefined, this);

        this.physics.add.overlap(this.bullets, this.galacticAuditors, (bullet: any, auditor: any) => {
             EightyNineProtocolService.hitAuditor(this, bullet, auditor);
        }, undefined, this);

        this.physics.add.overlap(this.player, this.ipirangaStations, (player: any, item: any) => {
            item.destroy();
            IpirangaStationService.activate(this, player);
        }, undefined, this);

        // Fiscal Paradise Collisions
        this.physics.add.overlap(this.player, this.offshoreAccounts, (player: any, item: any) => {
            item.destroy();
            FiscalParadiseService.activate(this, player, this.taxHavenShields);
        }, undefined, this);
        this.physics.add.overlap(this.player, this.unreportedAssets, (player: any, item: any) => {
            FiscalParadiseService.collectAsset(this, player, item);
        }, undefined, this);
        const shieldProjectileGroups = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders];
        shieldProjectileGroups.forEach(group => {
            this.physics.add.overlap(this.taxHavenShields, group, (shield: any, proj: any) => {
                FiscalParadiseService.hitProjectile(this, shield, proj, this.unreportedAssets);
            }, undefined, this);
        });

        // Militia Enforcer Collisions
        this.physics.add.overlap(this.player, this.militiaBadges, (player: any, item: any) => {
            item.destroy();
            MilitiaEnforcerService.activate(this, player, this.militiaEnforcers);
        }, undefined, this);
        this.physics.add.overlap(this.militiaEnforcers, this.enemies, (enforcer: any, enemy: any) => {
            MilitiaEnforcerService.hitEnemy(this, enforcer, enemy);
        }, undefined, this);

        this.physics.add.overlap(this.player, this.phantomLedgers, (player: any, item: any) => {
            item.destroy();
            PhantomWingmanService.activate(this, player, this.phantomDroids);
        }, undefined, this);
        this.physics.add.overlap(this.player, this.protocolBadges, (player: any, item: any) => { item.destroy(); ProtocolInterpreterService.activate(this, player); }, undefined, this);
        const phantomAbsorb = (droid: any, proj: any) => PhantomWingmanService.hitProjectile(this, droid, proj);
        this.physics.add.overlap(this.phantomDroids, this.fakeNewsGroup, phantomAbsorb, undefined, this);
        this.physics.add.overlap(this.phantomDroids, this.gavels, phantomAbsorb, undefined, this);
        this.physics.add.overlap(this.phantomDroids, this.soundwaves, phantomAbsorb, undefined, this);
        this.physics.add.overlap(this.phantomDroids, this.disinfoPulses, phantomAbsorb, undefined, this);
        this.physics.add.overlap(this.phantomDroids, this.rockets, phantomAbsorb, undefined, this);
        this.physics.add.overlap(this.phantomDroids, this.taxOrbs, phantomAbsorb, undefined, this);
        this.physics.add.overlap(this.phantomDroids, this.gagOrders, phantomAbsorb, undefined, this);

        this.physics.add.overlap(this.player, this.gravediggerShovels, (player: any, item: any) => {
            item.destroy();
            GravediggerService.activate(this, player);
        }, undefined, this);

        this.physics.add.overlap(this.player, this.gloDecrees, (player: any, item: any) => {
            item.destroy();
            GloDirectiveService.activate(this, player, this.gloCruisers);
        }, undefined, this);

        this.physics.add.overlap(this.player, this.spaceTombstones, (player: any, item: any) => {
            item.destroy();
            this.score += 250;
            if (this.scoreText) if (!((this as any).isCorporateCreditActive)) { this.scoreText.setText(`SCORE: ${this.score}`); }
            this.createFloatingText(player.x, player.y, "+250", '#777777');
        }, undefined, this);

        this.physics.add.overlap(this.player, this.logisticsCompasses, (player: any, item: any) => {
            item.destroy();
            LogisticsCompassService.activate(this, player);
        }, undefined, this);

        this.physics.add.overlap(this.player, this.syndicateContracts, (player: any, item: any) => {
            item.destroy();
            CoreSyndicateService.activate(this, player, this.syndicateCruisers);
        }, undefined, this);

        this.physics.add.overlap(this.player, this.syndicateCruisers, (player: any, cruiser: any) => {
            if (cruiser.getData('isHostile')) {
                this.hitPlayer(player, cruiser);
            }
        }, undefined, this);

        this.physics.add.overlap(this.bullets, this.syndicateCruisers, (bullet: any, cruiser: any) => {
            CoreSyndicateService.hitByPlayer(cruiser, bullet);
        }, undefined, this);

        this.physics.add.overlap(this.syndicateCruisers, this.enemies, (cruiser: any, enemy: any) => {
            if (!cruiser.getData('isHostile')) {
                this.hitEnemy(cruiser, enemy); // Crash into enemy
                cruiser.destroy();
            }
        }, undefined, this);

        this.physics.add.overlap(this.player, this.thermalSkillets, (player: any, item: any) => {
            item.destroy();
            GastronomicDiplomacyService.activate(this, player, this.kyberPatties);
        }, undefined, this);

        this.physics.add.overlap(this.kyberPatties, this.enemies, (patty: any, enemy: any) => {
            GastronomicDiplomacyService.hitEnemy(this, patty, enemy);
        }, undefined, this);


        this.physics.add.overlap(this.player, this.bactaPouches, (player: any, item: any) => {
            item.destroy();
            BactaPouchService.activate(this, player, this.gasClouds);
        }, undefined, this);

        this.physics.add.overlap(this.player, this.arborealKybers, (player: any, item: any) => {
            item.destroy();
            ArborealVisionService.activate(this, player, this.cyanDrones, this.magentaDrones);
        }, undefined, this);

        this.physics.add.overlap(this.cyanLasers, this.enemies, (laser: any, enemy: any) => {
            if (this.isArborealVisionActive) {
                ArborealVisionService.hitEnemy(this, laser, enemy);
            } else if (this.isBinaryAlignmentActive) {
                BinaryAlignmentService.hitEnemy(this, laser, enemy);
            }
        }, undefined, this);

        this.physics.add.overlap(this.magentaLasers, this.enemies, (laser: any, enemy: any) => {
            if (this.isBinaryAlignmentActive) {
                BinaryAlignmentService.hitEnemy(this, laser, enemy);
            }
        }, undefined, this);

        const enemyProjectilesForMagenta = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders];
        enemyProjectilesForMagenta.forEach(group => {
            this.physics.add.overlap(this.magentaLasers, group, (laser: any, proj: any) => {
                if (this.isArborealVisionActive) {
                    ArborealVisionService.hitProjectile(this, laser, proj);
                } else if (this.isBinaryAlignmentActive) {
                    BinaryAlignmentService.hitProjectile(this, laser, proj);
                }
            }, undefined, this);
            this.physics.add.overlap(this.cyanLasers, group, (laser: any, proj: any) => {
                if (this.isBinaryAlignmentActive) {
                    BinaryAlignmentService.hitProjectile(this, laser, proj);
                }
            }, undefined, this);
        });



        this.physics.add.overlap(this.player, this.residentialKeycards, (player: any, item: any) => {
            item.destroy();
            SectorDefenseService.activate(this, player, this.watchTurrets);
        }, undefined, this);

        this.physics.add.overlap(this.turretLasers, this.enemies, (laser: any, enemy: any) => {
            SectorDefenseService.hitEnemy(this, laser, enemy);
        }, undefined, this);

        const turretProjectiles = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders];
        turretProjectiles.forEach(group => {
             this.physics.add.overlap(this.turretLasers, group, (laser: any, proj: any) => {
                 laser.destroy();
                 proj.destroy();
             }, undefined, this);
        });

        // New Item Overlaps
        this.physics.add.overlap(this.player, this.secretBudgets, (player: any, item: any) => {
            item.destroy();
            TractorBudgetService.activate(this, player, this.ghostTractors);
        }, undefined, this);

        this.physics.add.overlap(this.player, this.shadowDossiers, (player: any, item: any) => {
            item.destroy();
            ParallelIntelService.activate(this, player, this.intelProbes);
        }, undefined, this);

        this.physics.add.overlap(this.player, this.chronoWatches, (player: any, item: any) => {
            item.destroy();
            const enemyGroups = [this.enemies, this.crimsonLeviathans, this.cabinetDrones, this.orangeDrones, this.melonVanguards, this.auditDrones, this.siphonDrones, this.blockadeShips, this.desertStriders];
            const projectileGroups = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders];
            ChronoSmugglerService.activate(this, player, enemyGroups, projectileGroups, this.dataBytes);
        }, undefined, this);

        // Intel Probe Interactions
        this.physics.add.overlap(this.intelProbes, this.boss, (probe: any, boss: any) => {
            if (probe.active && boss.active && !probe.isAttached) {
                probe.isAttached = true;
                probe.target = boss;
                probe.setVelocity(0, 0);
            }
        }, undefined, this);


        this.physics.add.overlap(this.player, this.blockadeShips, (player: any, ship: any) => { if (this.isCarbonite) { CarboniteService.handleDeflection(this, player, ship); } else { this.hitPlayer(player, ship); } }, undefined, this);
        this.physics.add.overlap(this.bullets, this.blockadeShips, (bullet: any, ship: any) => {
            BlockadeService.hitBlockade(this, ship, bullet, this.blockadeShips);
        }, undefined, this);
        this.physics.add.overlap(this.saberSprite, this.blockadeShips, (saber: any, ship: any) => {
            BlockadeService.hitBlockade(this, ship, saber, this.blockadeShips);
        }, undefined, this);

        // Novelty Mechanics Collisions
        this.physics.add.overlap(this.player, this.aquaDrives, (player: any, item: any) => {
            item.destroy();
            NoveltyService.triggerAquaDrive(this, player);
        }, undefined, this);
        this.physics.add.overlap(this.siphonDrones, this.bullets, (drone: any, bullet: any) => {
            if (!bullet.isTitanBeam && !bullet.isFlashdrive) bullet.destroy();
            drone.destroy();
            this.score += 2000 * (this.isInvertedDimension ? 3 : 1);
            if (this.scoreText) if (!((this as any).isCorporateCreditActive)) { this.scoreText.setText(`SCORE: ${this.score}`); }
            this.createFloatingText(drone.x, drone.y, "SIPHON DESTROYED!", '#00ff00', 25);

            // Drop back some truth or points
            for(let i=0; i<3; i++) {
                const coin = this.coins.get(drone.x + Phaser.Math.Between(-20, 20), drone.y + Phaser.Math.Between(-20, 20), 'golden_drop');
                if (coin) {
                    coin.setActive(true); coin.setVisible(true); coin.setVelocityY(100); coin.body.enable = true;
                }
            }
        }, undefined, this);
        this.physics.add.overlap(this.siphonDrones, this.player, (player: any, drone: any) => {
            // Steal truth/score
            this.truthMeter = Math.max(0, this.truthMeter - 5);
            this.score = Math.max(0, this.score - 100);
            this.createFloatingText(player.x, player.y - 20, "-TRUTH & POINTS!", '#ff0000', 16);
        }, undefined, this);
        this.physics.add.overlap(this.player, this.gasClouds, (player: any, cloud: any) => {
            NoveltyService.hitGasCloud(this, player, cloud);
        }, undefined, this);
        this.physics.add.overlap(this.gasClouds, this.enemies, (cloud: any, enemy: any) => {
            // Gas kills regular enemies
            this.hitEnemy(cloud, enemy);
        }, undefined, this);

        this.physics.add.overlap(this.bullets, this.boss, (boss: any, bullet: any) => {
            bullet.destroy();
            this.bossHit(20); // Player damage
        }, undefined, this);
        this.physics.add.overlap(this.saberSprite, this.boss, (boss: any, saber: any) => {
             this.bossHit(5); // Saber tick damage
        }, undefined, this);

        this.physics.add.overlap(this.player, this.fourLinesPowerups, this.collectFourLines, undefined, this);
        this.physics.add.overlap(this.player, this.coins, this.collectCoin, undefined, this);
        this.physics.add.overlap(this.fourLinesActiveGroup, this.enemies, (line: any, enemy: any) => {
             this.hitEnemy(line, enemy);
        }, undefined, this);
        this.physics.add.overlap(this.fourLinesActiveGroup, this.boss, (line: any, boss: any) => {
             this.bossHit(2); // Tick damage while sweeping over boss
        }, undefined, this);
        this.physics.add.overlap(this.fourLinesActiveGroup, this.fakeNewsGroup, (line: any, fn: any) => fn.destroy(), undefined, this);
        this.physics.add.overlap(this.fourLinesActiveGroup, this.gavels, (line: any, gavel: any) => gavel.destroy(), undefined, this);

        // Motociata Protection
        this.physics.add.overlap(this.fakeNewsGroup, this.convoyGroup, (convoy: any, proj: any) => proj.destroy());
        this.physics.add.overlap(this.gavels, this.convoyGroup, (convoy: any, gavel: any) => gavel.destroy());

        // Phantom Pen Logic
        this.physics.add.overlap(this.player, this.kyberInks, (player: any, kyberInk: any) => {
            TelekineticService.activatePhantomPen(this, player, kyberInk, this.phantomPens);
        }, undefined, this);

        this.physics.add.overlap(this.phantomPens, this.enemies, (pen: any, enemy: any) => {
            if (!pen.active || !enemy.active) return;
            enemy.destroy();
            this.score += 150 * (this.isInvertedDimension ? 3 : 1);
            if (!((this as any).isCorporateCreditActive)) { this.scoreText.setText(`SCORE: ${this.score}`); }
            this.createFloatingText(enemy.x, enemy.y, "PHANTOM STRIKE", '#00ffff');
            pen.body.velocity.x *= -1;
            pen.body.velocity.y *= -1;
            pen.attackTimer = this.time.now + 500;
        }, undefined, this);

        this.physics.add.overlap(this.phantomPens, this.boss, (pen: any, boss: any) => {
            if (!this.bossActive || this.bossHealth <= 0 || !pen.active || !boss.active) return;
            pen.body.velocity.x *= -1;
            pen.body.velocity.y *= -1;
            pen.attackTimer = this.time.now + 1000;
            this.createExplosion(pen.x, pen.y);
            this.cameras.main.shake(100, 0.01);
            boss.setTint(0x00ffff);
            this.time.delayedCall(100, () => {
                if (boss.active) boss.clearTint();
            });
            this.bossHit(2);
        }, undefined, this);

        // --- Herd Bypass Collisions ---
        this.physics.add.overlap(this.player, this.agroTokens, (player: any, token: any) => {
            token.destroy();
            LivestockService.triggerStampede(this, this.bovineCruisers);
        });
        this.physics.add.overlap(this.bovineCruisers, this.enemies, (cruiser: any, enemy: any) => {
            if (cruiser.active && enemy.active) {
                enemy.destroy();
                this.createExplosion(enemy.x, enemy.y);
                this.score += 50 * (this.isInvertedDimension ? 3 : 1);
                if (!((this as any).isCorporateCreditActive)) { this.scoreText.setText(`SCORE: ${this.score}`); }
            }
        });

        // --- Desert Mirage Collisions ---
        this.physics.add.overlap(this.player, this.flashDrives, (player: any, drive: any) => {
            drive.destroy();
            DataCourierService.activateMirage(this, player, this.dataBytes);
        });

        this.physics.add.overlap(this.player, this.vitalityHolocrons, (player: any, vit: any) => {
            vit.destroy();
            VitalityService.activate(this, player);
        });

        this.physics.add.overlap(this.player, this.sandRations, (player: any, item: any) => { item.destroy(); FarofaService.activate(this, player); }, undefined, this);
        this.physics.add.overlap(this.sandParticles, this.enemies, (particle: any, enemy: any) => { FarofaService.hitEnemy(this, particle, enemy); }, undefined, this);
        this.physics.add.overlap(this.sandParticles, this.boss, (particle: any, boss: any) => { FarofaService.hitEnemy(this, particle, boss); }, undefined, this);
        const sandProjectileGroups = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders];
        sandProjectileGroups.forEach(group => {
             this.physics.add.overlap(this.sandParticles, group, (particle: any, proj: any) => { FarofaService.hitProjectile(this, particle, proj); }, undefined, this);
        });

        this.physics.add.overlap(this.player, this.riverMaps, (player: any, map: any) => {
            map.destroy();
            HydroBypassService.activate(this, player, this.hydroRivers);
        });
        this.physics.add.overlap(this.player, this.dataBytes, (player: any, byte: any) => {
            DataCourierService.collectDataByte(this, player, byte);
        });

        // Unbreakable Tap
        this.input.on('pointerdown', () => {
            const now = Date.now();
            if (now - this.lastTap < 300) {
                 this.triggerUltimate();
            }
            this.lastTap = now;
        });

        OffscreenService.watch(this);
        VoiceService.speak('start');
    }

    private setupPause(): void {
        this.pauseClock ??= new PauseClock(this.time);
        this.pauseClock.reset();
        const pause = () => this.pauseRun();
        const resumed = () => {
            this.pauseClock!.resume();
            // Tecla solta durante a pausa não chega aqui e ficaria presa.
            this.input.keyboard!.resetKeys();
        };
        this.input.keyboard!.on('keydown-P', pause);
        this.input.keyboard!.on('keydown-ESC', pause);
        // Trocar de aba ou bloquear o celular no meio da partida também pausa.
        this.game.events.on(Phaser.Core.Events.HIDDEN, pause);
        this.events.on(Phaser.Scenes.Events.RESUME, resumed);
        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            this.game.events.off(Phaser.Core.Events.HIDDEN, pause);
            this.events.off(Phaser.Scenes.Events.RESUME, resumed);
        });
    }

    private pauseRun(): void {
        if (this.runFinished || !this.scene.isActive()) return;
        this.pauseClock!.pause();
        this.scene.pause();
        this.scene.launch('PauseScene');
    }

    update(_loopTime: number, delta: number) {
        // Desconta o tempo pausado: cadência de tiro, chefe e recargas param junto.
        const time = this.time.now;
        this.backdrop.update();
        this.updateBoss(time, delta);
        RestrainingBoltService.update(this, this.player, [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs]);

        // Truth Bar UI
        this.truthBarFill.width = (this.truthMeter / 100) * 200;
        this.creditsText.setText(`CREDITS: ${Math.floor(this.creditsScore)}`);
        this.creditsBarFill.width = Math.min(200, Math.max(0, (this.creditsScore / 10000) * 200));

        // Hyper-Dash (formerly Filibuster) Logic
        const shift = this.shiftKey;
        if (shift.isDown && this.truthMeter > 0 && !this.isHyperDashing && (this.cursors.left.isDown || this.cursors.right.isDown || this.cursors.up.isDown || this.cursors.down.isDown)) {
            // Activate Hyper-Dash
            this.isHyperDashing = true;
            this.isUnbreakable = true;
            this.truthMeter -= 10;
            this.createFloatingText(this.player.x, this.player.y, "HYPER-DASH!", '#00ffff', 25);

            // Jet-ski/Hyper drive visual
            this.player.setTint(0x00ffff);
            const dashEmitter = this.add.particles(0, 0, 'bullet', {
                speed: { min: 200, max: 400 },
                scale: { start: 1, end: 0 },
                blendMode: 'ADD',
                lifespan: 300,
                quantity: 10,
                tint: 0x00ffff,
                follow: this.player
            });
            dashEmitter.setDepth(8);

            // Double the speed modifier
            const dashEvent = this.time.addEvent({
                delay: 500, // 0.5s dash
                callback: () => {
                    this.isHyperDashing = false;
                    if (!this.saberActive && !this.isTitanMode && !this.isHitchhiking && !this.isImponderable) {
                        this.isUnbreakable = false;
                        this.player.clearTint();
                    }
                    dashEmitter.destroy();
                }
            });
        }

        // Titan Activation
        const keyT = this.titanKey;
        if (Phaser.Input.Keyboard.JustDown(keyT) && this.truthMeter >= 100) {
             this.activateTitanProtocol();
        }

        // SOS Alien Trigger Logic
        const keyL = this.sosKey;
        if (keyL.isDown && this.player.body.velocity.x === 0 && this.player.body.velocity.y === 0 && !this.sosTriggered) {
            this.sosTimer += delta;

            // Visual feedback while holding L
            if (this.sosTimer > 500 && Math.floor(time / 100) % 2 === 0) {
                 this.player.setTint(0x00ff00);
            } else {
                 this.player.clearTint();
            }

            if (this.sosTimer > 1500) { // Reduced trigger time from 2000 to 1500
                this.sosTriggered = true;
                this.player.clearTint();
                this.fireSOSFlare();
            }
        } else if (!keyL.isDown) {
            this.sosTimer = 0;
            // Clear tint if stopped pressing L before triggering
            if (!this.isHitchhiking && !this.isUnbreakable && !this.isTitanMode) {
                this.player.clearTint();
            }
        }

        // UI for Titan
        if (this.truthMeter >= 100) {
             if (!this.data.get('titanReadyText')) {
                 const txt = this.add.text(this.scale.width/2, this.scale.height - 200, "TITAN READY\nPRESS 'T'", { fontSize: '40px', color: '#ffd700', align: 'center', stroke: '#000', strokeThickness: 4 }).setOrigin(0.5).setDepth(100);
                 this.tweens.add({ targets: txt, alpha: 0, yoyo: true, duration: 500, repeat: -1 });
                 this.data.set('titanReadyText', txt);

                 // Add touch listener for mobile
                 txt.setInteractive().on('pointerdown', () => this.activateTitanProtocol());
             }
        } else {
             const txt = this.data.get('titanReadyText');
             if (txt) {
                 txt.destroy();
                 this.data.remove('titanReadyText');
             }
        }

        // Hitchhiking Follow
        if (this.isHitchhiking && this.hitchhikeTruckTarget && this.hitchhikeTruckTarget.active) {
            this.player.x = this.hitchhikeTruckTarget.x;
            this.player.y = this.hitchhikeTruckTarget.y + 30; // Cling to the front/windshield
            this.player.setVelocity(0, 0);
        }

        // Convoy Follow
        this.convoyGroup.children.each((child: any) => {
             if (child.active) {
                 child.x = this.player.x + (child.offsetX || 0);
                 child.y = this.player.y + (child.offsetY || 0);
             }
             return true;
        });

        // Tractor Beam Effect
        if (this.hasTractorBeam) {
            const pullGroups = [
                this.powerups, this.niobiumGroup, this.fuelGroup, this.milkGroup,
                this.ballotGroup, this.penGroup, this.saberItems, this.briefcases,
                this.orangeDrones, this.fourLinesPowerups, this.serums, this.cloaks,
                this.tractorModules, this.flashdrives, this.bluePills, this.holocrons,
                this.syntheticProteins, this.orbitalChairs, this.classifiedArchives, this.gloDecrees
            ];

            pullGroups.forEach(group => {
                group.children.each((item: any) => {
                    if (item && item.active) {
                        const distance = Phaser.Math.Distance.Between(this.player.x, this.player.y, item.x, item.y);
                        if (distance < 300) { // Range of tractor beam
                            this.physics.moveToObject(item, this.player, 300);
                        }
                    }
                    return true;
                });
            });
        }

        // Update Teflon Service
        TeflonService.update(this, this.player, [this.fakeNewsGroup, this.rockets, this.taxOrbs, this.soundwaves, this.disinfoPulses, this.gagOrders]);

        AthleticConditioningService.update(this, this.player);

        // Player Movement
        if (this.player.active && (this as any).isCarbonite) {
            this.player.setVelocity(0, 0);
        } else if (this.player.active && this.isChoking) {
            CrustaceanService.handleMovement(this, this.player);

        } else if (this.player.active && this.isAquaticMode) {
            // Aquatic Mode only controls X axis, Y is forced by the service
            let vx = 0;
            if (this.cursors.left.isDown) vx = -600;
            else if (this.cursors.right.isDown) vx = 600;

            if (this.invertedControls || this.isInvertedDimension || this.isLogisticsInverted) {
                vx = -vx;
            }
            this.player.setVelocityX(vx);
        } else if (this.player.active && !this.isHitchhiking && !this.isVacationing && !this.isChoking) {
            let baseSpeed = this.isExiled ? 450 : 300;
            if (this.isVeteranMode) baseSpeed *= 1.5;
            if (this.isNebulaSlowed) baseSpeed *= 0.5;
            if (this.isSignaling) baseSpeed *= 0.5; // Slow down while signaling
            if (this.isInSanctuary) baseSpeed *= 0.2; // Very slow during sanctuary
            if (this.isOrbitalExtensionActive) baseSpeed *= 0.7; // Slowed down by extension module
            if (this.isUntraceableSpeed) baseSpeed *= 1.8; // High speed
            if (this.isVitalityMode) baseSpeed *= 1.6; // Athlete speed boost
            if (this.player.getData('isNiobiumCoated')) baseSpeed *= 0.7; // Slowed down by heavy Niobium shield

            let speed = this.isHyperDashing ? 800 : baseSpeed;

            // Only update via keyboard if pointer is not down
            if (!this.input.activePointer.isDown) {
                let vx = 0;
                let vy = 0;

                if (this.cursors.left.isDown) vx = -speed;
                else if (this.cursors.right.isDown) vx = speed;

                if (this.cursors.up.isDown) vy = -speed;
                else if (this.cursors.down.isDown) vy = speed;

                if (this.invertedControls || this.isInvertedDimension || this.isLogisticsInverted) {
                    vx = -vx;
                    vy = -vy;
                }

                this.player.setVelocity(vx, vy);
            } else {
                 // If pointer is down, handle inverted controls on pointer movement (if needed)
                 // Physics moveToObject is handled in the create event pointermove.
                 // For now, we just ensure we don't zero it out.
                 if (this.invertedControls || this.isInvertedDimension || this.isLogisticsInverted) {
                     this.player.setVelocity(-this.player.body.velocity.x, -this.player.body.velocity.y);
                 }
            }
        }

        // Firing
        let isFiring = false;
        if (time > this.lastFired && this.player.active && !this.isGatorMode && !this.isSilenced && !this.isExiled && !this.isNebulaSlowed && !this.isSignaling && !this.isInSanctuary && !this.isCarbonite && !this.isVacationing && !this.isFamiliarMode && !this.isChoking && !this.isAquaticMode && !this.isFateDeciding) {
            if (this.isBinaryAlignmentActive) {
                BinaryAlignmentService.fire(this, this.player, this.cyanLasers, this.magentaLasers, time);
                let delay = (this.isLegendMode || this.isImponderable) ? 80 : 150; // slightly faster fire rate
                if ((this as any).isCorporateCreditActive) delay = 50;
                if (this.isVeteranMode) delay *= 0.5;
                this.lastFired = time + delay;
                isFiring = true;
            } else if ((this as any).isGestureArtilleryActive) {
                 // The service handles the firing for this mode, do not fire regular bullets.
                 isFiring = true;
                 // Set lastFired just to keep it somewhat in sync if mode ends
                 this.lastFired = time + 100;
            } else if (this.isTitanMode) {
                 this.fireTitanBeam();
                 this.lastFired = time + 100; // Fast fire rate
                 isFiring = true;
            } else {
                 this.fireBullet();
                 if (this.resonanceDrones.countActive(true) > 0) {
                     ResonanceService.fire(this, this.resonanceDrones, this.bullets);
                 }
                 PhantomClonerService.fire(this, this.bullets);
                 let delay = (this.isLegendMode || this.isImponderable) ? 80 : 250;
                 if ((this as any).isCorporateCreditActive) delay = 50; // Unlimited rapid fire!
                 if (this.isVeteranMode) delay *= 0.5; // Double fire rate
                 if (this.isAscended) delay *= 0.5; // Ascended mode doubles fire rate
                 this.lastFired = time + delay;
                 isFiring = true;
            }
        }

        GestureArtilleryService.update(this, this.player, this.activeHoloHands, this.kineticPulses, time);

        // Transcendence Wait Logic (72 Hours)
        TranscendenceService.checkWaitTime(this, this.player, delta, this.cursors, isFiring);

        // Saber
        if (this.saberSprite.visible) {
             this.saberSprite.setPosition(this.player.x, this.player.y);
             this.saberSprite.angle += 15;
        }

        // Shield
        if (this.shieldSprite.visible) {
            this.shieldSprite.setPosition(this.player.x, this.player.y);
            this.shieldSprite.angle += 5;
        }

        // Cleanup
        SurpriseService.updateTalkeys(this, this.enemies, this.soundwaves, this.player);
        IndomitableService.updateAuditDrones(this, this.auditDrones, this.player);
        TractorBudgetService.updateGhostTractors(this, this.ghostTractors);
        TruthMinistryService.applyCensorshipAura(this, this.player, this.truthMinistryShips);
        VitalityService.update(this, this.player);
        HydroBypassService.update(this, this.player, this.hydroRivers, this.enemies);
        NoveltyService.updateSiphonDrones(this, this.siphonDrones, this.player);
        TelekineticService.updatePhantomPens(this, this.phantomPens, this.player, this.enemies, time);
        ResonanceService.update(this, this.resonanceDrones, this.player, time, this.bullets);

        // Rebellion Logic
        RebellionService.updateHackedEnemies(this, this.enemies);
        RebellionService.updateRebelCamps(this, this.rebelCamps, this.enemies, [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders]);

        // Defector Logic
        DefectorService.update(this, this.rogueInquisitors, this.player, this.enemies, this.fakeNewsGroup, time, this.bullets);

        // Fraction Logic
        if (this.activeFractionDrone) {
             FractionService.update(this, this.activeFractionDrone, this.player, time);
        }

        LogisticsCompassService.update(this, [this.enemies, this.cabinetDrones, this.orangeDrones, this.melonVanguards, this.auditDrones, this.siphonDrones, this.desertStriders]);
        FarofaService.update(this, this.player, this.sandParticles, time);

        DiplomaticAsylumService.update(this, this.player, this.diplomatDrones, time);
        BurgerFlipperService.update(this, this.player, this.thermalSpatulas, time);
        CoreSyndicateService.update(this, this.syndicateCruisers, this.player, this.enemies, this.bullets, time);
        GastronomicDiplomacyService.update(this, this.kyberPatties, this.player, time);

        // Project Mechanics Logic
        BountyHunterService.update(this, this.cacMercenaries, this.enemies, time);
        ExecutivePenService.update(this, this.bicSaberBlades, time);
        BananaSaberService.update(this, this.orbitingBananasSabers, time);
        if (this.isPrivatizationActive) {
            const enemyGroups = [this.enemies, this.crimsonLeviathans, this.cabinetDrones, this.orangeDrones, this.melonVanguards, this.auditDrones, this.siphonDrones];
            PrivatizationService.update(this, this.player, enemyGroups, time);
        }

        // Festive Acolyte Mechanics Logic
        FestiveAcolyteService.update(this, this.festiveAcolytes, this.player, time, delta, this.fallacyPulses, this.enemies);

        // Phantom Commando Logic
        ShadowCommandoService.update(this, this.shadowCommandos, this.player, this.shadowBlasters, time);

        ProxyService.update(this, this.proxyDrones, this.player, time);
        PhantomWingmanService.update(this, this.phantomDroids, this.player, time);
        ProtocolInterpreterService.update(this, this.player, [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders], time);
        BreachProtocolService.update(this, this.stfProbes, this.player, time);
        EchoChamberService.update(this, this.player);
        GoldenFaucetService.update(this, this.player, this.goldenDrops, time);
        OrbitalExtensionService.update(this, this.scrapTurrets, this.player, time, this.bullets);


        ShadowCabinetService.update(this, this.player, this.shadowClones, this.bullets, time);

        ElderStatesmanService.update(this, this.spectralCounts, this.enemies);

        EightyNineProtocolService.update(this, this.galacticAuditors, this.player, time);

        FiscalParadiseService.update(this, this.player, this.taxHavenShields, time);
        MilitiaEnforcerService.update(this, this.player, this.militiaEnforcers, this.bullets, time);

        // New Mechanics Logic
        PhantomClonerService.update(this, this.player);
        UfoDisclosureService.update(this, this.enemies, this.boss);
        PhantomElectorService.update(this, this.phantomElectors, this.player, time, this.bullets);

        MemoryWiperService.update(this, time);
        HoloNetService.update(this, this.enemies);
        HoloTireService.updateTires(this, this.holoTires, this.anthemNotes, this.enemies);
        SpectralAideService.update(this, this.player, this.spectralAides);

        // Pharma Transmission Check
        this.pharmaTransmissions.children.each((transmission: any) => {
            if (transmission && transmission.active && transmission.y > this.scale.height) {
                PharmaTransmissionService.ignoreTransmission(this, this.player, transmission);
            }
            return true;
        });

        this.esotericCompasses.children.each((compass: any) => {
            if (compass && compass.active && compass.y > this.scale.height) {
                compass.destroy();
            }
            return true;
        });
        NumeralsService.updateSquad(this, this.numeralDrones, this.player, time, this.coins, this.disinfoPulses, this.bullets);
        BarricadeService.updateBarricades(this, this.activeBarricades);
        SatelliteService.update(this, this.broadcasterDrones, this.broadcastWaves, this.player, time);
        BanishedService.updateZealots(this, this.zealots, this.enemies, time);


        // Astrology Logic
        AstrologyService.updatePhilosophers(this, this.spectralPhilosophers, [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs], this.coins, time);

        // Update Intel Probes
        const allEnemiesForProbes = this.enemies; // Mostly target regular enemies for simplicity, but could be extended
        ParallelIntelService.update(this, this.intelProbes, allEnemiesForProbes, this.dataBytes, time);


        BactaPouchService.update(this, this.player, this.gasClouds, time);
        BananaSaberService.update(this, this.activeBananaSabers, time);

        if (this.isArborealVisionActive) {
            ArborealVisionService.update(this, this.player, this.cyanDrones, this.magentaDrones, this.cyanLasers, this.magentaLasers, time);
        } else if (this.isBinaryAlignmentActive) {
            BinaryAlignmentService.update(this, this.cyanLasers, this.magentaLasers, time);
        }

        // Armament Directive Updates
        ArmamentDirectiveService.update(this, this.player, this.civilianBlasters, this.bullets);


        if (this.isSignaling) {
            const enemyGroups = [this.enemies, this.cabinetDrones, this.orangeDrones, this.melonVanguards, this.auditDrones, this.siphonDrones];
            const projectileGroups = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs];
            AstralSignalService.update(this, this.player, enemyGroups, projectileGroups, time);
        }

        if (this.activeEnergyFence) {
            EnergyFenceService.updateFence(this, this.activeEnergyFence, this.player);
            // Dynamic collision is not added here to avoid duplicates.
            // We use the scene update loop to check overlaps if they are not physics-based, or add the collider once in activate.
            // Alternatively, add colliders dynamically.
            const currentProjGroups = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs];
            currentProjGroups.forEach(group => {
                 if (group && this.activeEnergyFence && this.activeEnergyFence.active) {
                     this.physics.world.overlap(this.activeEnergyFence, group, (fence: any, proj: any) => {
                         EnergyFenceService.absorbProjectile(this, fence, proj, this.enemies);
                     });
                 }
            });
        }

        if (this.isCarWashActive || this.isCleanRecordActive) {
            const enemyGroups = [this.enemies, this.cabinetDrones, this.orangeDrones, this.melonVanguards, this.auditDrones, this.siphonDrones];
            const projectileGroups = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders];
            CarWashService.update(this, this.player, enemyGroups, projectileGroups, time);
        }

        if (this.isSpeederMode) {
             const projectileGroups = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.gagOrders];
             SpeederService.update(this, this.player, projectileGroups);
        }

        AstroMaintenanceService.update(this, this.maintenanceDrones, this.laserCurbs);
        TruckPatriotService.update(this, this.heavyTransports);
                AquaticVanguardService.update(this, this.player, this.waterWakes, time);
        GagOrderService.update(this, this.enemies);
        AnalogAuditService.update(this, this.auditReceipts, this.enemies, this.bullets, time);

        if ((this as any).isWithinFourLines) {
             const enemyGroups = [this.enemies, this.crimsonLeviathans, this.cabinetDrones, this.orangeDrones, this.melonVanguards, this.supremeCapes, this.auditDrones, this.siphonDrones, this.emas, this.desertStriders];
             enemyGroups.forEach(group => {
                 FourLinesService.updateFourLines(this, this.player, group);
             });
        }

        // Market Force (Invisible Grip) Logic
        if (this.isInvisibleGripActive && this.player.active) {
             const enemyGroups = [this.enemies, this.crimsonLeviathans, this.cabinetDrones, this.orangeDrones, this.melonVanguards, this.supremeCapes, this.auditDrones, this.siphonDrones, this.emas];
             const projectileGroups = [this.fakeNewsGroup, this.gavels, this.soundwaves, this.disinfoPulses, this.rockets, this.taxOrbs, this.rainDrops];
             MarketForceService.updateAura(this, this.player, enemyGroups, projectileGroups, time);
        }

        // Echo Chamber Bounds Logic for Projectiles
        const handleBounds = (p: any, isPlayerBullet: boolean = false) => {
            if (this.isEchoChamberActive) {
                if (p.x < 0) { p.x = 0; p.setVelocityX(Math.abs(p.body.velocity.x) || 100); p.setVelocityY(p.body.velocity.y); }
                else if (p.x > this.scale.width) { p.x = this.scale.width; p.setVelocityX(-Math.abs(p.body.velocity.x) || -100); p.setVelocityY(p.body.velocity.y); }
            }
            if (p.y < -50 || p.y > this.scale.height + 50) p.destroy();
        };

        this.bullets.children.each((b: any) => { handleBounds(b, true); return true; });
        this.fakeNewsGroup.children.each((fn: any) => { handleBounds(fn); return true; });
        this.soundwaves.children.each((sw: any) => { handleBounds(sw); return true; });
        this.taxOrbs.children.each((orb: any) => { handleBounds(orb); return true; });
        this.gavels.children.each((g: any) => { handleBounds(g); return true; });


        this.gloDecrees.children.each((d: any) => { if (d.y > this.scale.height + 50) d.destroy(); return true; });
        this.holoTires.children.each((t: any) => { if (t.y < -50) t.destroy(); return true; });
        this.anthemNotes.children.each((n: any) => { if (n.y < -50 || n.y > this.scale.height + 50 || n.x < -50 || n.x > this.scale.width + 50) n.destroy(); return true; });

        this.cyanLasers.children.each((l: any) => { if (l.y < -50 || l.y > this.scale.height + 50 || l.x < -50 || l.x > this.scale.width + 50) l.destroy(); return true; });
        this.magentaLasers.children.each((l: any) => { if (l.y < -50 || l.y > this.scale.height + 50 || l.x < -50 || l.x > this.scale.width + 50) l.destroy(); return true; });

        this.sandRations.children.each((sr: any) => { if (sr.y > this.scale.height + 50) sr.destroy(); return true; });
        this.sandParticles.children.each((p: any) => { if (p.y > this.scale.height + 50 || p.x < -50 || p.x > this.scale.width + 50) p.destroy(); return true; });

        this.unreportedAssets.children.each((a: any) => { if (a.y > this.scale.height + 50) a.destroy(); return true; });

        this.togas.children.each((t: any) => {
            if (t.active) {
                if (t.y > this.scale.height + 50) {
                    t.destroy();
                } else if (time > t.getData('lastShot')) {
                    const gavel = this.gavels.get(t.x, t.y + 20, 'gavel');
                    if (gavel) {
                        gavel.setActive(true);
                        gavel.setVisible(true);
                        this.physics.moveToObject(gavel, this.player, 200);
                        gavel.body.enable = true;
                    }
                    t.setData('lastShot', time + Phaser.Math.Between(1500, 3000));
                }
            }
            return true;
        });

        this.enemies.children.each((e: any) => {
            if (e.y > this.scale.height + 50) {
                const ex = e.x;
                const ey = e.y - 50; // Capture near bottom
                e.destroy();
                if (this.isApathetic) {
                    ApathyProtocolService.handleEnemyEscape(this, ex, ey);
                }
            }
            return true;
        });
        this.blockadeShips.children.each((s: any) => { if (s.y > this.scale.height + 50) s.destroy(); return true; });
        this.quadrantMapGroup.children.each((qm: any) => { if (qm.y > this.scale.height + 50) qm.destroy(); return true; });
        this.holoGestures.children.each((gesture: any) => { if (gesture.y > this.scale.height + 50) gesture.destroy(); return true; });
        this.fourLinesPowerups.children.each((p: any) => { if (p.y > this.scale.height + 50) p.destroy(); return true; });
        this.indomitableCores.children.each((c: any) => { if (c.y > this.scale.height + 50) c.destroy(); return true; });
        this.smuggledJewels.children.each((j: any) => { if (j.y > this.scale.height + 50) j.destroy(); return true; });
        this.gagOrders.children.each((g: any) => {
            if (g.y > this.scale.height + 50) g.destroy();
            return true;
        });
        this.spaceCattleGroup.children.each((c: any) => {
            if (c.y < -100) c.destroy();
            return true;
        });

        // Supreme Cape Movement & Attacks
        this.supremeCapes.children.each((cape: any) => {
            if (cape.active) {
                // Sway horizontally
                cape.setVelocityX(Math.sin(time / 500) * 150);

                // Shoot gag orders targeting Decoy or Player
                if (!cape.lastShot || time > cape.lastShot) {
                    const gag = this.gagOrders.get(cape.x, cape.y + 30, 'gag_order');
                    if (gag) {
                        gag.setActive(true);
                        gag.setVisible(true);

                        const target = DecoyService.getTarget(this, this.player);
                        this.physics.moveToObject(gag, target, 200);

                        gag.body.enable = true;

                        this.tweens.add({
                            targets: gag,
                            scale: { start: 0.5, end: 1.5 },
                            duration: 1000,
                            yoyo: true,
                            repeat: -1
                        });
                    }
                    cape.lastShot = time + 2000;
                }
            }
            return true;
        });

        this.swarmDrones.children.each((drone: any) => {
            if (drone.y < -50) drone.destroy();
            return true;
        });

        this.emas.children.each((ema: any) => {
             // Check if it's off the side of the screen (spared)
             if (ema.active && (ema.x < -100 || ema.x > this.scale.width + 100)) {
                 // High chance to drop Cloro-shield (Concentrated Ration) when spared
                 if (Math.random() > 0.2) { // 80% chance
                     const dropX = ema.x < -100 ? 50 : this.scale.width - 50; // Ensure drop is visible on screen edges
                     const reward = this.milkGroup.get(dropX, ema.y, 'condensed_milk');
                     if (reward) {
                         reward.setActive(true);
                         reward.setVisible(true);
                     reward.setVelocityY(-50);
                     }
                     this.createFloatingText(dropX, ema.y, "GRATEFUL NATURE!", '#00ff00', 20);
                 }
                 ema.destroy();
             }
             return true;
        });
    }

    // --- Helpers ---

    createFloatingText(x: number, y: number, text: string, color: string, size: number = 20) {
        const t = this.add.text(x, y, text, { fontSize: `${size}px`, color: color, fontStyle: 'bold', stroke: '#000', strokeThickness: 3 }).setOrigin(0.5);
        this.tweens.add({
            targets: t,
            y: y - 50,
            alpha: 0,
            duration: 1000,
            onComplete: () => t.destroy()
        });
    }

    /** Services call this through `any`; without it, the exception stops Phaser's loop and the game freezes. */
    createExplosion(x: number, y: number) {
        this.explosionEmitter.explode(16, x, y);
    }

    playSound(key: string) {
        // Placeholder for sound manager
    }

    spawnSatelliteDish() {
        const item = this.satelliteDishes.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'satellite_dish');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(80);
            item.body.enable = true;
        }
    }

    spawnBluePill() {
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const pill = this.bluePills.get(x, -50, 'blue_pill');
        if (pill) {
            pill.setActive(true);
            pill.setVisible(true);
            pill.setVelocityY(150);
            pill.body.enable = true;
        }
    }

    collectBluePill(player: any, pill: any) {
        pill.destroy();
        if (this.isImponderable) return;

        this.isImponderable = true;
        this.isUnbreakable = true;
        this.cameras.main.flash(500, 0, 0, 255);
        this.createFloatingText(this.player.x, this.player.y, "THE IMPONDERABLE FORCE!", '#0000ff', 25);
        this.player.setTint(0x0000ff);
        this.playSound('powerup');

        this.time.delayedCall(10000, () => {
            this.isImponderable = false;
            if (!this.saberActive && !this.isTitanMode && !this.isHitchhiking) {
                this.isUnbreakable = false;
                this.player.clearTint();
            }
        });
    }


    spawnCreditRelay() {
        const item = this.creditRelays.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'credit_relay');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.body.enable = true;
            item.setVelocityY(120);

            this.tweens.add({
                targets: item,
                yoyo: true,
                scaleX: 1.2,
                scaleY: 1.2,
                duration: 400,
                repeat: -1
            });
        }
    }

    spawnNauticalLanyard() {
        const item = this.nauticalLanyards.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'nautical_lanyard');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.body.enable = true;
            item.setVelocityY(100);

            // Wobble
            this.tweens.add({
                targets: item,
                angle: 15,
                duration: 500,
                yoyo: true,
                repeat: -1
            });
        }
    }

    spawnGoldenFaucet() {
        const item = this.goldenFaucets.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'golden_faucet');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(100);
            item.body.enable = true;
        }
    }

    spawnCarboniteBlock() {
        const item = this.carboniteBlocks.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'carbonite_block');
        if (Math.random() < 0.03) {
            const pizza = this.pizzaBoxes.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'pizza_box');
            if (pizza) {
                pizza.setActive(true);
                pizza.setVisible(true);
                pizza.body.enable = true;
                pizza.setVelocityY(100);
            }
        }
        if (Math.random() < 0.03) {
            const hg = this.highGrounds.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'high_ground_icon');
            if (hg) {
                hg.setActive(true);
                hg.setVisible(true);
                hg.body.enable = true;
                hg.setVelocityY(100);
            }
        }
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(100);
            item.body.enable = true;
        }
    }

    spawnEnemy() {
        if (this.bossActive) return;

        if (Math.random() > 0.99) this.spawnGoldenFaucet();
        if (Math.random() > 0.99) this.spawnCarboniteBlock();
        if (Math.random() > 0.985) {
            const bolt = this.restrainingBolts.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'restraining_bolt');
            if (bolt) { bolt.setActive(true); bolt.setVisible(true); bolt.setVelocityY(150); bolt.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const helmet = this.rebelHelmets.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'rebel_helmet');
            if (helmet) { helmet.setActive(true); helmet.setVisible(true); helmet.setVelocityY(150); helmet.body.enable = true; }
        }

        if (Math.random() > 0.98) this.spawnNiobium();
        if (Math.random() > 0.98) this.spawnPatriotTruck();
        if (Math.random() > 0.99) {
            const box = this.aidBoxes.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'emergency_aid_box');
            if (box) { box.setActive(true); box.setVisible(true); box.setVelocityY(150); box.body.enable = true; }
        }
        if (Math.random() > 0.99) {
            const analogPrinter = this.analogPrinters.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'analog_printer');
            if (analogPrinter) { analogPrinter.setActive(true); analogPrinter.setVisible(true); analogPrinter.setVelocityY(150); analogPrinter.body.enable = true; }
        }
        if (Math.random() > 0.99) {
            const banana = this.bananasSaberItems.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'bananas_saber');
            if (banana) { banana.setActive(true); banana.setVisible(true); banana.setVelocityY(150); banana.body.enable = true; }
        }

        if (Math.random() > 0.95) { // Spawn Toga enemy
            const toga = this.togas.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'toga');
            if (toga) {
                toga.setActive(true);
                toga.setVisible(true);
                toga.setVelocityY(this.gameSpeed * 0.8);
                toga.body.enable = true;
                toga.setData('lastShot', 0);
                (toga as any).hp = 2;
            }
        }

        // Boss Spawn Condition
        if (this.score > 2000 && !this.bossActive && this.bossHealth > 0) {
                     this.spawnBoss();
             return;
        }

        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const enemy = this.enemies.get(x, -50, 'enemy');
        if (enemy) {
            enemy.setActive(true);
            enemy.setVisible(true);

            if ((this as any).isChronoSlowActive) {
                enemy.setData('originalVy', this.gameSpeed);
                enemy.setData('originalVx', 0);
                enemy.setVelocityY(this.gameSpeed * 0.1);
                enemy.setTint(0xffd700);
            } else {
                enemy.setVelocityY(this.gameSpeed);
            }

            enemy.body.enable = true;

            // Randomly assign types based on sector
            if (Math.random() > 0.9) {
                 enemy.setTint(0xff00ff); // Special
                 (enemy as any).isJammer = true;
            } else {
                 enemy.clearTint();
            }
        }

        if (Math.random() > 0.98) this.spawnEma();
        if (Math.random() > 0.98) this.spawnSatelliteDish();
        if (Math.random() > 0.99) this.spawnFlashDrivePurge();
        if (Math.random() > 0.99) this.spawnSaberItem();
        if (Math.random() > 0.99) {
            const b = this.briefcases.get(Phaser.Math.Between(50, this.scale.width-50), -50, 'briefcase');
            if(b) { b.setActive(true); b.setVisible(true); b.setVelocityY(150); }
        }
        if (Math.random() > 0.95) {
            const lines = this.fourLinesPowerups.get(Phaser.Math.Between(50, this.scale.width-50), -50, 'four_lines_core');
            if(lines) { lines.setActive(true); lines.setVisible(true); lines.setVelocityY(150); }
        }

        // New Services Spawns
        if (Math.random() > 0.99 && this.score > 1500) TruthMinistryService.spawnShip(this, this.truthMinistryShips);
        if (Math.random() > 0.995 && this.score > 2000) AllocationService.spawnCruiser(this, this.allocationCruisers);
        if (Math.random() > 0.985) {
            const m = this.mourningStars.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'mourning_star');
            if (m) { m.setActive(true); m.setVisible(true); m.setVelocityY(150); m.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const account = this.offshoreAccounts.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'offshore_account');
            if (account) { account.setActive(true); account.setVisible(true); account.setVelocityY(150); account.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const badge = this.militiaBadges.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'militia_badge');
            if (badge) { badge.setActive(true); badge.setVisible(true); badge.setVelocityY(150); badge.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const datacron = this.corruptedDatacrons.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'corrupted_datacron');
            if (datacron) { datacron.setActive(true); datacron.setVisible(true); datacron.setVelocityY(150); datacron.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const hp = this.holoProjectors.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'holo_projector');
            if (hp) { hp.setActive(true); hp.setVisible(true); hp.setVelocityY(150); hp.body.enable = true; }
        }

        if (Math.random() > 0.99 && this.score > 1000) {
            BlockadeService.spawnBlockade(this, this.blockadeShips);
        }

        // Surprise Features Spawns
        if (Math.random() > 0.90) SurpriseService.spawnTalkey(this, this.enemies, Phaser.Math.Between(50, this.scale.width - 50));
        if (Math.random() > 0.98) SurpriseService.spawnTractor(this, this.tractors, this.player);
        if (Math.random() > 0.95) this.spawnSacredTire();
                if (Math.random() > 0.97) this.spawnBluePill();
        if (Math.random() > 0.99) this.spawnNauticalLanyard();
        if (Math.random() > 0.99) this.spawnCreditRelay();
        if (Math.random() > 0.99) CrimsonService.spawnLeviathan(this, this.crimsonLeviathans, this.player);

        if (Math.random() > 0.985) {
            const x = Phaser.Math.Between(50, this.scale.width - 50);
            const faucet = this.goldenFaucets.get(x, -50, 'golden_faucet');
            if (faucet) { faucet.setActive(true); faucet.setVisible(true); faucet.setVelocityY(150); faucet.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const x = Phaser.Math.Between(50, this.scale.width - 50);
            const block = this.carboniteBlocks.get(x, -50, 'carbonite_block');
            if (block) { block.setActive(true); block.setVisible(true); block.setVelocityY(150); block.body.enable = true; }

        }
        if (Math.random() > 0.985) {
            const saber = this.bananasSabers.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'bananas_saber');
            if (saber) { saber.setActive(true); saber.setVisible(true); saber.setVelocityY(150); saber.body.enable = true; }

        }

        if (Math.random() > 0.985) {
            const x = Phaser.Math.Between(50, this.scale.width - 50);
            const scroll = this.draftDecrees.get(x, -50, 'decree_scroll');
            if (scroll) { scroll.setActive(true); scroll.setVisible(true); scroll.setVelocityY(100); scroll.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const cheque = this.phantomCheques.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'phantom_cheque');
            if (cheque) { cheque.setActive(true); cheque.setVisible(true); cheque.setVelocityY(150); cheque.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const station = this.ipirangaStations.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'ipiranga_station');
            if (station) { station.setActive(true); station.setVisible(true); station.setVelocityY(150); station.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const x = Phaser.Math.Between(50, this.scale.width - 50);
            const seal = this.centennialSeals.get(x, -50, 'centennial_seal');
            if (seal) { seal.setActive(true); seal.setVisible(true); seal.setVelocityY(150); seal.body.enable = true; }
        }
        if (Math.random() > 0.998) {
            const crate = this.legumeCrates.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'legume_crate');
            if (crate) {
                crate.setActive(true);
                crate.setVisible(true);
                crate.setVelocityY(150);
                crate.body.enable = true;
            }
        }
        if (Math.random() > 0.985) CrimsonService.spawnTriCore(this, this.triCores);

        if (Math.random() > 0.99) {
            const x = Phaser.Math.Between(50, this.scale.width - 50);
            const treat = this.coreTreats.get(x, -50, 'core_treat');
            if (treat) { treat.setActive(true); treat.setVisible(true); treat.setVelocityY(150); treat.body.enable = true; }
        }
        if (Math.random() > 0.99) {
            const x = Phaser.Math.Between(50, this.scale.width - 50);
            const jeep = this.rustyJeeps.get(x, -50, 'rusty_jeep');
            if (jeep) { jeep.setActive(true); jeep.setVisible(true); jeep.setVelocityY(150); jeep.body.enable = true; }
        }
        if (Math.random() > 0.99) {
            const x = Phaser.Math.Between(50, this.scale.width - 50);
            const spore = this.microSpores.get(x, -50, 'micro_spore');
            if (spore) { spore.setActive(true); spore.setVisible(true); spore.setVelocityY(150); spore.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const x = Phaser.Math.Between(50, this.scale.width - 50);
            const keys = this.motorcycleKeys.get(x, -50, 'motorcycle_keys');
            if (keys) { keys.setActive(true); keys.setVisible(true); keys.setVelocityY(150); keys.body.enable = true; }
        }

        if (Math.random() < 0.02) {
            const pill = this.cloroPills.get(x, -50, 'cloro_pill');
            if (pill) { pill.setActive(true); pill.setVisible(true); pill.setVelocityY(120); pill.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const teflon = this.teflonCoatings.get(x, -50, 'teflon_coating');
            if (teflon) { teflon.setActive(true); teflon.setVisible(true); teflon.setVelocityY(150); teflon.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const ink = this.kyberInks.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'kyber_ink');
            if (ink) {
                ink.setActive(true);
                ink.setVisible(true);
                ink.setVelocityY(150);
                ink.body.enable = true;
            }
        }

        // New Features Spawns
                if (Math.random() > 0.985) {
            const ledger = this.phantomLedgers.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'phantom_ledger');
            if (ledger) { ledger.setActive(true); ledger.setVisible(true); ledger.setVelocityY(150); ledger.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const item = this.protocolBadges.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'protocol_badge');
            if (item) { item.setActive(true); item.setVisible(true); item.setVelocityY(150); item.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const gs = this.gravediggerShovels.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'gravedigger_shovel');
            if (gs) { gs.setActive(true); gs.setVisible(true); gs.setVelocityY(150); gs.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const lc = this.logisticsCompasses.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'logistics_compass');
            if (lc) { lc.setActive(true); lc.setVisible(true); lc.setVelocityY(150); lc.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const pouch = this.bactaPouches.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'bacta_pouch');
            if (pouch) { pouch.setActive(true); pouch.setVisible(true); pouch.setVelocityY(150); pouch.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const sc = this.syndicateContracts.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'syndicate_contract');
            if (sc) { sc.setActive(true); sc.setVisible(true); sc.setVelocityY(150); sc.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const ak = this.arborealKybers.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'holocron');
            if (ak) {
                ak.setActive(true);
                ak.setVisible(true);
                ak.setVelocityY(150);
                ak.body.enable = true;
                ak.setTint(0x00aaff); // Tint cyan to differentiate
            }
        }

        if (Math.random() > 0.985) {
            const ts = this.thermalSkillets.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'thermal_skillet');
            if (ts) { ts.setActive(true); ts.setVisible(true); ts.setVelocityY(150); ts.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const qm = this.quadrantMapGroup.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'quadrant_map');
            if (qm) { qm.setActive(true); qm.setVisible(true); qm.setVelocityY(150); qm.body.enable = true; }
        }

        // Spawn Tractor Budget Datapad
        if (Math.random() > 0.985) {
            const bp = this.budgetDatapads.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'budget_datapad');
            if (bp) { bp.setActive(true); bp.setVisible(true); bp.setVelocityY(150); bp.body.enable = true; }
        }
        if (Math.random() > 0.99) this.spawnAstralPipe();
        if (Math.random() > 0.985) {
            const sr = this.sandRations.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'sand_ration');
            if (sr) { sr.setActive(true); sr.setVisible(true); sr.setVelocityY(150); sr.body.enable = true; }
        }
        if (Math.random() > 0.985) this.spawnPatriotCell();
        if (Math.random() > 0.985) {
            const dp = this.slicerDatapads.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'slicer_datapad');
            if (dp) { dp.setActive(true); dp.setVisible(true); dp.setVelocityY(150); dp.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const tp = this.tentPowerups.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'tent_powerup');
            if (tp) { tp.setActive(true); tp.setVisible(true); tp.setVelocityY(150); tp.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const fp = this.forgedPasses.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'forged_pass');
            if (fp) { fp.setActive(true); fp.setVisible(true); fp.setVelocityY(150); fp.body.enable = true; }
        }
        if (Math.random() > 0.9995) { // extremely rare
            const cc = this.creditChips.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'credit_chip');
            if (cc) { cc.setActive(true); cc.setVisible(true); cc.setVelocityY(150); cc.body.enable = true; }
        }

        if (Math.random() > 0.9995) { // Fate Core (extremely rare)
            const fc = this.fateCores.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'fate_core');
            if (fc) { fc.setActive(true); fc.setVisible(true); fc.setVelocityY(100); fc.body.enable = true; }
        }

        // Spawn Strider occasionally
        if (Math.random() > 0.995) {
            AvianService.spawnStrider(this, this.player, this.desertStriders);
        }

        if (Math.random() > 0.985) {
            const holocron = this.inquisitorHolocrons.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'inquisitor_holocron');
            if (holocron) { holocron.setActive(true); holocron.setVisible(true); holocron.setVelocityY(150); holocron.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const tear = this.dimensionTears.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'dimension_tear');
            if (tear) { tear.setActive(true); tear.setVisible(true); tear.setVelocityY(150); tear.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const breachToken = this.breachTokens.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'breach_token');
            if (breachToken) { breachToken.setActive(true); breachToken.setVisible(true); breachToken.setVelocityY(150); breachToken.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const scroll = this.ancientScrolls.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'ancient_scroll');
            if (scroll) { scroll.setActive(true); scroll.setVisible(true); scroll.setVelocityY(150); scroll.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const podium = this.councilPodiums.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'council_podium');
            if (podium) { podium.setActive(true); podium.setVisible(true); podium.setVelocityY(150); podium.body.enable = true; }
        }

        // New Item Spawns
        if (Math.random() > 0.985) {
            const burger = this.diplomaticBurgers.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'diplomatic_burger');
            if (burger) { burger.setActive(true); burger.setVisible(true); burger.setVelocityY(150); burger.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const budget = this.secretBudgets.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'secret_budget');
            if (budget) { budget.setActive(true); budget.setVisible(true); budget.setVelocityY(150); budget.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const dossier = this.shadowDossiers.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'shadow_dossier');
            if (dossier) { dossier.setActive(true); dossier.setVisible(true); dossier.setVelocityY(150); dossier.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const watch = this.chronoWatches.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'chrono_watch');
            if (watch) { watch.setActive(true); watch.setVisible(true); watch.setVelocityY(150); watch.body.enable = true; }
        }


        if (Math.random() > 0.985) {
            const keycard = this.residentialKeycards.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'residential_keycard');
            if (keycard) { keycard.setActive(true); keycard.setVisible(true); keycard.setVelocityY(150); keycard.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const hdd = this.wipedHdds.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'wiped_hdd');
            if (hdd) { hdd.setActive(true); hdd.setVisible(true); hdd.setVelocityY(150); hdd.body.enable = true; }
        }

        // Spawn Nebula Whale occasionally
        if (Math.random() > 0.998) {
            CetaceanService.spawnWhale(this, this.nebulaWhales);
        }

        if (Math.random() > 0.985) {
            const saucer = this.unknownSaucers.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'unknown_saucer');
            if (saucer) {
                saucer.setActive(true);
                saucer.setVisible(true);
                saucer.setVelocityY(150);
                saucer.body.enable = true;
            }
        }

        if (Math.random() > 0.985) {
             const grip = this.invisibleGrips.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'invisible_grip');
             if (grip) {
                 grip.setActive(true);
                 grip.setVisible(true);
                 grip.setVelocityY(150);
                 grip.body.enable = true;
             }
        }

        if (Math.random() > 0.98) {
            const pix = this.pixCrystals.get(Phaser.Math.Between(50, this.scale.width-50), -50, 'credits_crystal');
            if (pix) {
                pix.setActive(true);
                pix.setVisible(true);
                pix.setVelocityY(150);
                pix.body.enable = true;
            }
        }
        if (Math.random() > 0.995) { // Very rare
            const councilTrigger = this.shadowCouncilTriggers.get(Phaser.Math.Between(50, this.scale.width-50), -50, 'briefcase');
            if (councilTrigger) {
                councilTrigger.setActive(true);
                councilTrigger.setVisible(true);
                councilTrigger.setVelocityY(150);
                councilTrigger.body.enable = true;
            }
        }

        if (Math.random() > 0.98) this.spawnSerum();
        if (Math.random() > 0.98) this.spawnCloak();
        if (Math.random() > 0.985) this.spawnCeilingBreaker();
        if (Math.random() > 0.98) this.spawnPhantomCloner();
        if (Math.random() > 0.95) this.spawnRogueBlade();
        if (Math.random() > 0.98) this.spawnFlashdrive();
        if (Math.random() > 0.98) this.spawnTractorModule();
        if (Math.random() > 0.98) this.spawnGoldenCompass();
        if (Math.random() > 0.98) this.spawnMutagenVial();
        if (Math.random() > 0.98) this.spawnPatriotHorn();
        if (Math.random() > 0.98) this.spawnHolocron();
        if (Math.random() > 0.98) PatriotStrikeService.spawnRallyBeacon(this, this.rallyBeacons);
        if (Math.random() > 0.99 && this.score > 1000) this.spawnSupremeCape();
        if (Math.random() > 0.98) this.spawnSyntheticProtein();
        if (Math.random() > 0.98) this.spawnOrbitalChair();
        if (Math.random() > 0.98) this.spawnClassifiedArchive();
        if (Math.random() > 0.95) this.spawnMelonVanguard();
        if (Math.random() > 0.99) DiplomaticCargoService.spawnEscort(this, this.diplomaticEscorts);
        if (Math.random() > 0.98) this.spawnKyloroCrystal();
        if (Math.random() > 0.98) this.spawnOpaqueDatacard();
        if (Math.random() > 0.985) this.spawnInfiniteLedgerItem();

        if (Math.random() > 0.995) {
            const x = Phaser.Math.Between(50, this.scale.width - 50);
            const jewel = this.cartelJewels.get(x, -50, 'cartel_jewel');
            if (jewel) { jewel.setActive(true); jewel.setVisible(true); jewel.setVelocityY(150); jewel.body.enable = true; }
        }
        if (Math.random() > 0.995) {
            const x = Phaser.Math.Between(50, this.scale.width - 50);
            const compass = this.esotericCompasses.get(x, -50, 'esoteric_compass');
            if (compass) { compass.setActive(true); compass.setVisible(true); compass.setVelocityY(150); compass.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const dossier = this.cabinetDossiers.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'cabinet_dossier');
            if (dossier) { dossier.setActive(true); dossier.setVisible(true); dossier.setVelocityY(150); dossier.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const permit = this.scrapPermits.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'scrap_permit');
            if (permit) {
                permit.setActive(true);
                permit.setVisible(true);
                permit.setVelocityY(150);
                permit.body.enable = true;
            }
        }
        if (Math.random() > 0.985) {
            const band = this.resistanceBands.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'resistance_band');
            if (band) { band.setActive(true); band.setVisible(true); band.setVelocityY(150); band.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const gesture = this.holoGestures.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'holo_gesture');
            if (gesture) {
                gesture.setActive(true);
                gesture.setVisible(true);
                gesture.setVelocityY(150);
                gesture.body.enable = true;
            }
        }

        // --- Herd Bypass / Desert Mirage Spawns ---
        if (Math.random() > 0.985) {
            const token = this.agroTokens.get(Phaser.Math.Between(50, this.scale.width-50), -50, 'agro_token');
            if(token) { token.setActive(true); token.setVisible(true); token.setVelocityY(150); token.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const drive = this.flashDrives.get(Phaser.Math.Between(50, this.scale.width-50), -50, 'flash_drive');
            if(drive) { drive.setActive(true); drive.setVisible(true); drive.setVelocityY(150); drive.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const vit = this.vitalityHolocrons.get(Phaser.Math.Between(50, this.scale.width-50), -50, 'vitality_holocron');
            if (vit) { vit.setActive(true); vit.setVisible(true); vit.setVelocityY(120); vit.body.enable = true; }
        }

        if (Math.random() > 0.99) {
            const rmap = this.riverMaps.get(Phaser.Math.Between(50, this.scale.width-50), -50, 'river_map');
            if (rmap) { rmap.setActive(true); rmap.setVisible(true); rmap.setVelocityY(150); rmap.body.enable = true; }
        }

        if (Math.random() > 0.99) {
            const core = this.indomitableCores.get(Phaser.Math.Between(50, this.scale.width-50), -50, 'indomitable_core');
            if(core) { core.setActive(true); core.setVisible(true); core.setVelocityY(150); core.body.enable = true; }
        }
        if (Math.random() > 0.99) {
            const jewel = this.smuggledJewels.get(Phaser.Math.Between(50, this.scale.width-50), -50, 'smuggled_jewel');
            if(jewel) { jewel.setActive(true); jewel.setVisible(true); jewel.setVelocityY(150); jewel.body.enable = true; }
        }
        if (Math.random() > 0.99) {
            const truffle = this.kesselTruffles.get(Phaser.Math.Between(50, this.scale.width-50), -50, 'kessel_truffle');
            if(truffle) { truffle.setActive(true); truffle.setVisible(true); truffle.setVelocityY(150); truffle.body.enable = true; }
        }
        if (Math.random() > 0.99) {
            const env = this.encryptedEnvelopes.get(Phaser.Math.Between(50, this.scale.width-50), -50, 'encrypted_envelope');
            if(env) { env.setActive(true); env.setVisible(true); env.setVelocityY(150); env.body.enable = true; }
        }
        if (Math.random() > 0.99) {
            const filter = this.terracottaFilters.get(Phaser.Math.Between(50, this.scale.width-50), -50, 'terracotta_filter');
            if(filter) { filter.setActive(true); filter.setVisible(true); filter.setVelocityY(150); filter.body.enable = true; }
        }


        if (Math.random() < 0.015) {
             const fraction = this.fractionCores.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'fraction_core');
             if (fraction) { fraction.setActive(true); fraction.setVisible(true); fraction.setVelocityY(150); fraction.body.enable = true; }
        }

        // New Mechanics Spawns
        if (Math.random() > 0.985) {
            const scanner = this.biometricScanners.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'biometric_scanner');
            if (scanner) { scanner.setActive(true); scanner.setVisible(true); scanner.setVelocityY(150); scanner.body.enable = true; }
        }

        if (Math.random() > 0.98) {
            const veteranBadge = this.veteranBadges.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'veteran_badge');
            if (veteranBadge) { veteranBadge.setActive(true); veteranBadge.setVisible(true); veteranBadge.setVelocityY(150); veteranBadge.body.enable = true; }
        }
        if (Math.random() > 0.98) {
            const warrant = this.tribunalWarrants.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'tribunal_warrant');
            if (warrant) { warrant.setActive(true); warrant.setVisible(true); warrant.setVelocityY(150); warrant.body.enable = true; }
        }
        if (Math.random() > 0.97) {
            const swampNebula = this.swampNebulas.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'swamp_nebula');
            if (swampNebula) { swampNebula.setActive(true); swampNebula.setVisible(true); swampNebula.setVelocityY(150); swampNebula.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const flatDisc = this.flatDiscs.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'flat_disc');
            if (flatDisc) { flatDisc.setActive(true); flatDisc.setVisible(true); flatDisc.setVelocityY(150); flatDisc.body.enable = true; }
        }

        if (Math.random() > 0.98) {
            const crest = this.familyCrests.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'family_crest');
            if (crest) { crest.setActive(true); crest.setVisible(true); crest.setVelocityY(150); crest.body.enable = true; }
        }
        if (Math.random() > 0.98) {
            const fence = this.energyFences.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'energy_fence');
            if (fence) { fence.setActive(true); fence.setVisible(true); fence.setVelocityY(150); fence.body.enable = true; }
        }
        if (Math.random() > 0.99) { // Rare
            const ribbon = this.chancellorRibbons.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'chancellor_ribbon');
            if (ribbon) { ribbon.setActive(true); ribbon.setVisible(true); ribbon.setVelocityY(150); ribbon.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const rc = this.resonanceCrystals.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'resonance_crystal');
            if (rc) { rc.setActive(true); rc.setVisible(true); rc.setVelocityY(150); rc.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const signal = this.astralSignals.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'astral_signal');
            if (signal) { signal.setActive(true); signal.setVisible(true); signal.setVelocityY(150); signal.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const folder = this.evidenceFolders.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'evidence_folder');
            if (folder) { folder.setActive(true); folder.setVisible(true); folder.setVelocityY(150); folder.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const prism = this.binaryPrisms.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'binary_prism');
            if (prism) { prism.setActive(true); prism.setVisible(true); prism.setVelocityY(150); prism.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const speeder = this.mythicSpeeders.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'mythic_speeder');
            if (speeder) { speeder.setActive(true); speeder.setVisible(true); speeder.setVelocityY(150); speeder.body.enable = true; }
        }

        if (Math.random() > 0.995) {
            const keys = this.immortalityKeys.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'immortality_keys');
            if (keys) { keys.setActive(true); keys.setVisible(true); keys.setVelocityY(100); keys.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const ship = this.untraceableShips.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'untraceable_ship');
            if (ship) { ship.setActive(true); ship.setVisible(true); ship.setVelocityY(150); ship.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const xr = this.xRouters.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'x_router');
            if (xr) { xr.setActive(true); xr.setVisible(true); xr.setVelocityY(150); xr.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const flare = this.powerups.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'signal_flare');
            if (flare) { flare.setActive(true); flare.setVisible(true); flare.setVelocityY(150); flare.body.enable = true; flare.setScale(2); }
        }

        if (this.time.now > this.nextTransportSpawnTime && Phaser.Math.Between(1, 100) > 50) {
            const ho = this.hoodOrnaments.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'hood_ornament');
            if (ho) {
                ho.setActive(true);
                ho.setVisible(true);
                ho.setVelocityY(this.gameSpeed / 2);
                this.nextTransportSpawnTime = this.time.now + 40000;
            }
        }

        if (this.time.now > this.nextBeaconSpawnTime && Phaser.Math.Between(1, 100) > 50) {
            const tb = this.treadBeacons.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'tread_beacon');
            if (tb) {
                tb.setActive(true);
                tb.setVisible(true);
                tb.setVelocityY(this.gameSpeed / 2);
                this.nextBeaconSpawnTime = this.time.now + 50000;
            }
        }

        // Project Mechanics Spawns
        if (Math.random() > 0.99) this.spawnGoldenFaucet();

        if (Math.random() > 0.985) {
            const badge = this.beskarBadges.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'beskar_badge');
            if (badge) { badge.setActive(true); badge.setVisible(true); badge.setVelocityY(150); badge.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const pen = this.bicPens.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'bic_pen');
            if (pen) { pen.setActive(true); pen.setVisible(true); pen.setVelocityY(150); pen.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const condensate = this.azureCondensates.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'azure_condensate');
            if (condensate) { condensate.setActive(true); condensate.setVisible(true); condensate.setVelocityY(150); condensate.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const spark = this.privatizationSparks.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'privatization_spark');
            if (spark) { spark.setActive(true); spark.setVisible(true); spark.setVelocityY(150); spark.body.enable = true; }
        }

        // Festive Acolyte & Martyr Spawns
        if (Math.random() > 0.985) {
            const relic = this.orthodoxRelics.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'orthodox_relic');
            if (relic) { relic.setActive(true); relic.setVisible(true); relic.setVelocityY(150); relic.body.enable = true; }
        }
        if (Math.random() > 0.985) {
            const dagger = this.assassinDaggers.get(Phaser.Math.Between(50, this.scale.width - 50), this.scale.height + 50, 'assassin_dagger');
            if (dagger) {
                dagger.setActive(true);
                dagger.setVisible(true);
                // Moves upwards fast
                dagger.setVelocityY(-350);
                dagger.body.enable = true;
            }
        }

        // Phantom Commando Spawn
        if (Math.random() > 0.985) {
            const medal = this.shadowMedals.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'shadow_medal');
            if (medal) { medal.setActive(true); medal.setVisible(true); medal.setVelocityY(150); medal.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const seal = this.consularSeals.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'consular_seal');
            if (seal) { seal.setActive(true); seal.setVisible(true); seal.setVelocityY(150); seal.body.enable = true; }
        }

        // Shrimp & Aide Spawns
        if (Math.random() > 0.98) this.spawnSpaceShrimp();
        if (Math.random() > 0.98) this.spawnAcaiBowl();
        if (Math.random() > 0.98) PharmaTransmissionService.spawn(this, this.pharmaTransmissions);
        if (Math.random() > 0.985) this.spawnGoulashRation();
        if (Math.random() > 0.985) this.spawnApathyHolocron();

        if (Math.random() > 0.98) this.spawnLiveBadge();
        if (Math.random() > 0.985) this.spawnDrone01();

        // Astro Maintenance Spawn
        if (Math.random() > 0.98) this.spawnPaintCan();

        // Carp Protocol Spawn
        if (Math.random() > 0.985) this.spawnRoyalCarp();

        if (Math.random() > 0.98) this.spawnEchoRouter();

        if (Math.random() > 0.98) this.spawnRealEstateDeed();

        if (Math.random() > 0.99 && this.score > 1500) {
            OverrideService.activate(this, this.player, this.enemies, this.analogReceipts);
        }

        if (Math.random() > 0.985) {
            const chip = this.proxyChips.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'proxy_chip');
            if (chip) { chip.setActive(true); chip.setVisible(true); chip.setVelocityY(150); chip.body.enable = true; }
        }

        if (Math.random() > 0.985) {
            const ticket = this.vacationTickets.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'vacation_ticket');
            if (ticket) { ticket.setActive(true); ticket.setVisible(true); ticket.setVelocityY(150); ticket.body.enable = true; }
        }

        // Novelty Spawns
        if (Math.random() > 0.985) {
            const module = this.aquaDrives.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'aqua_drive');
            if (module) { module.setActive(true); module.setVisible(true); module.setVelocityY(150); module.body.enable = true; }
        }
        if (Math.random() > 0.99) { // 1% chance
            const drone = this.siphonDrones.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'siphon_drone');
            if (drone) {
                drone.setActive(true); drone.setVisible(true); drone.body.enable = true;
                this.createFloatingText(drone.x, drone.y + 20, "SIPHON DRONE!", '#ff0000', 25);
            }
        }
    }


    spawnNiobium() {
        if (this.niobiumGroup.countActive(true) >= this.niobiumGroup.maxSize) return;
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const item = this.niobiumGroup.get(x, -50, 'niobium');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
        }
    }

    spawnDrone01() {
        const item = this.drone01s.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'drone_01');
        if (item) {
            item.setActive(true); item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
        }
    }

    spawnAstralPipe() {
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const item = this.astralPipes.get(x, -50, 'astral_pipe');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
        }

        // Randomly spawn GLO Decree
        if (Math.random() > 0.985) {
            const decree = this.gloDecrees.get(Phaser.Math.Between(50, this.scale.width-50), -50, 'glo_decree');
            if(decree) { decree.setActive(true); decree.setVisible(true); decree.setVelocityY(150); decree.body.enable = true; }
        }
    }

    spawnLiveBadge() {
        const item = this.liveBadges.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'live_badge');
        if (item) {
            item.setActive(true); item.setVisible(true);
            item.setVelocityY(100);
            item.body.enable = true;
        }
    }

    spawnPaintCan() {
        const item = this.paintCans.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'astral_paint_can');
        if (item) {
            item.setActive(true); item.setVisible(true);
            item.setVelocityY(100);
            item.body.enable = true;
            this.tweens.add({ targets: item, angle: 360, duration: 2000, repeat: -1 });
        }
    }

    spawnRoyalCarp() {
        const item = this.royalCarps.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'royal_carp');
        if (item) {
            item.setActive(true); item.setVisible(true);
            item.setVelocityY(120);
            item.body.enable = true;
            this.tweens.add({ targets: item, angle: { from: -15, to: 15 }, duration: 400, yoyo: true, repeat: -1 });
        }
    }

    spawnEchoRouter() {
        const item = this.echoRouters.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'echo_router');
        if (item) {
            item.setActive(true); item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
            this.tweens.add({ targets: item, angle: { from: -10, to: 10 }, yoyo: true, duration: 200, repeat: -1 });
        }
    }

    spawnRealEstateDeed() {
        const item = this.realEstateDeeds.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'real_estate_deed');
        if (item) {
            item.setActive(true); item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
            this.tweens.add({ targets: item, angle: { from: -5, to: 5 }, yoyo: true, duration: 300, repeat: -1 });
        }
    }

    spawnPatriotCell() {
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const item = this.patriotCells.get(x, -50, 'patriot_cell');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
        }
    }

    spawnSyntheticProtein() {
        if (this.syntheticProteins.countActive(true) >= 2) return;
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const item = this.syntheticProteins.get(x, -50, 'synthetic_protein');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
        }
    }

    spawnOrbitalChair() {
        if (this.orbitalChairs.countActive(true) >= 1) return;
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const item = this.orbitalChairs.get(x, -50, 'orbital_chair');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
        }
    }

    spawnClassifiedArchive() {
        if (this.classifiedArchives.countActive(true) >= 1) return;
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const item = this.classifiedArchives.get(x, -50, 'classified_archive');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
        }
    }

    spawnKyloroCrystal() {
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const item = this.kyloroCrystals.get(x, -50, 'kyloro_crystal');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
        }
    }


    spawnInfiniteLedgerItem() {
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const item = this.infiniteLedgerItems.get(x, -50, 'infinite_ledger_item');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
        }
    }

    spawnOpaqueDatacard() {
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const item = this.opaqueDatacards.get(x, -50, 'opaque_datacard');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
        }
    }

    spawnMelonVanguard() {
        if (this.melonVanguards.countActive(true) >= 2) return;
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const item = this.melonVanguards.get(x, -50, 'melon_vanguard');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(100);
            item.body.enable = true;
            (item as any).hp = 5;
            (item as any).isRed = false;
        }
    }

    spawnSpaceShrimp() {
        const item = this.spaceShrimps.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'space_shrimp');
        if (item) {
            item.setActive(true); item.setVisible(true);
            item.setVelocityY(100);
            item.body.enable = true;
        }
    }

    spawnAcaiBowl() {
        const item = this.acaiBowls.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'acai_bowl');
        if (item) {
            item.setActive(true); item.setVisible(true);
            item.setVelocityY(100);
            item.body.enable = true;
        }
    }

    spawnGoulashRation() {
        const item = this.goulashRations.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'goulash_ration');
        if (item) {
            item.setActive(true); item.setVisible(true);
            item.setVelocityY(100);
            item.body.enable = true;
        }
    }

    spawnApathyHolocron() {
        if (this.apathyHolocrons.countActive(true) > 0) return;
        const item = this.apathyHolocrons.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'apathy_holocron');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(100);
            item.body.enable = true;
        }
    }



    spawnMutagenVial() {
        const item = this.powerups.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'mutagen_vial');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(120);
            (item as any).isMutagenVial = true;
        }
    }

    spawnHolocron() {
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const item = this.holocrons.get(x, -50, 'holocron');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
        }
    }

    spawnPatriotHorn() {
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const item = this.patriotHorns.get(x, -50, 'patriot_horn');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
        }
    }

    spawnSupremeCape() {
        if (this.supremeCapes.countActive(true) > 0) return;
        const x = Phaser.Math.Between(100, this.scale.width - 100);
        const cape = this.supremeCapes.get(x, -50, 'supreme_cape');
        if (cape) {
            cape.setActive(true);
            cape.setVisible(true);
            cape.setVelocityY(50);
            cape.body.enable = true;
            (cape as any).hp = 10; // Mini-boss toughness

            // Stop around the top 1/3 of the screen
            this.time.delayedCall(3000, () => {
                if (cape.active) {
                    cape.setVelocityY(0);
                }
            });

            // Leave eventually
            this.time.delayedCall(15000, () => {
                if (cape.active) {
                    cape.setVelocityY(-150);
                }
            });
        }
    }

    spawnPhantomCloner() {
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const cloner = this.phantomCloners.get(x, -50, 'phantom_cloner');
        if (cloner) {
            cloner.setActive(true);
            cloner.setVisible(true);
            cloner.setVelocityY(150);
            cloner.body.enable = true;
        }
    }

    spawnSerum() {
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const serum = this.serums.get(x, -50, 'serum_vial');
        if (serum) {
            serum.setActive(true);
            serum.setVisible(true);
            serum.setVelocityY(150);
            serum.body.enable = true;
        }
    }

    spawnCloak() {
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const cloak = this.cloaks.get(x, -50, 'stealth_cloak');
        if (cloak) {
            cloak.setActive(true);
            cloak.setVisible(true);
            cloak.setVelocityY(150);
            cloak.body.enable = true;
        }
    }

    spawnFlashdrive() {
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const item = this.flashdrives.get(x, -50, 'flashdrive');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
        }
    }

    spawnGoldenCompass() {
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const item = this.goldenCompasses.get(x, -50, 'golden_compass');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
        }
    }

    spawnTractorModule() {
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const item = this.tractorModules.get(x, -50, 'tractor_module');
        if (item) {
            item.setActive(true);
            item.setVisible(true);
            item.setVelocityY(150);
            item.body.enable = true;
        }
    }

    spawnRogueBlade() {
        const side = Math.random() > 0.5 ? -1 : 1;
        const x = side === -1 ? -50 : this.scale.width + 50;
        const blade = this.rogueBlades.get(x, Phaser.Math.Between(100, 500), 'rogue_blade');
        if (blade) {
            blade.setActive(true); blade.setVisible(true);
            blade.setVelocityX(400 * -side);
            blade.setFlipX(side === 1);
            blade.body.enable = true;
        }
    }

    spawnPatriotTruck() {
        if (this.patriotTrucks.countActive(true) > 0) return;
        const x = Phaser.Math.Between(100, this.scale.width - 100);
        const truck = this.patriotTrucks.get(x, -100, 'patriot_truck');
        if (truck) {
            truck.setActive(true);
            truck.setVisible(true);
            truck.setVelocityY(250); // Moves faster than normal obstacles
            truck.body.enable = true;
            (truck as any).hp = 5;
        }
    }

    spawnSacredTire() {
        const x = Phaser.Math.Between(100, this.scale.width - 100);
        const tire = this.sacredTires.get(x, -50, 'sacred_tire');
        if (tire) {
            tire.setActive(true);
            tire.setVisible(true);
            tire.setVelocityY(100);
            tire.body.enable = true;
            tire.body.setImmovable(true);
        }
    }

    spawnFlashDrivePurge() {
        const item = this.flashDrivePurges.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'flash_drive');
        if (item) { item.setActive(true); item.setVisible(true); item.setVelocityY(150); }
    }

    spawnEma() {
        const side = Math.random() > 0.5 ? -1 : 1;
        const x = side === -1 ? -50 : this.scale.width + 50;
        const ema = this.emas.get(x, Phaser.Math.Between(100, 500), 'ema');
        if (ema) {
            ema.setActive(true); ema.setVisible(true);
            ema.setVelocityX(200 * -side);
            ema.setFlipX(side === 1);
        }
    }

    spawnSaberItem() {
        const item = this.saberItems.get(Phaser.Math.Between(50, this.scale.width-50), -50, 'chainsaw');
        if(item) { item.setActive(true); item.setVisible(true); item.setVelocityY(150); }
    }

    fireBullet() {
        let key = 'bullet';
        if (this.isUploadingTruth) key = 'flashdrive';
        if ((this as any).isReptilianMode) key = 'acid_spit';

        if ((this as any).isCorporateCreditActive) {
            CorporateCreditService.handleShot(this);
            // Fire 5 golden bullets in a spread
            for (let i = -2; i <= 2; i++) {
                const bullet = this.bullets.get(this.player.x, this.player.y - 40, key);
                if (bullet) {
                    bullet.setTexture(key);
                    bullet.setActive(true);
                    bullet.setVisible(true);
                    bullet.setTint(0xffd700);
                    bullet.setScale(1.5);
                    bullet.body.velocity.y = -600;
                    bullet.body.velocity.x = i * 100;

                    // Cleanup timeout to prevent object pool pollution
                    this.time.delayedCall(2000, () => {
                         if (bullet) {
                              bullet.clearTint();
                              bullet.setScale(1);
                              bullet.body.velocity.x = 0;
                         }
                    });
                }
            }
            this.playSound('shoot');
            return;
        }

        const bullet = this.bullets.get(this.player.x, this.player.y - 40, key);
        if (bullet) {
            // Need to set texture explicitly in case the bullet is reused from a pool with a different texture
            bullet.setTexture(key);
            bullet.setActive(true);
            bullet.setVisible(true);

            // Explicitly reset properties for pooled objects
            bullet.setScale(1);
            bullet.body.velocity.x = 0;
            bullet.setVelocityY(-800);

            if (this.isUploadingTruth) {
                bullet.clearTint();
                (bullet as any).isFlashdrive = true;
            } else {
                bullet.setTint(0x00ff00);
                (bullet as any).isFlashdrive = false;
            }
        }
    }

    toggleStance() {
        this.currentStance = this.currentStance === 'LIBERTY' ? 'ORDER' : 'LIBERTY';
        this.stanceText.setText(this.currentStance);
        this.stanceText.setColor(this.currentStance === 'LIBERTY' ? '#00ff00' : '#ff0000');
    }

    activateForceDecree() {
        if (this.pens > 0) {
            this.pens--;
            this.cameras.main.flash(500, 0, 255, 255);
            this.createFloatingText(this.scale.width/2, this.scale.height/2, "COMMAND OVERRIDE!", '#ffd700', 40);
            VoiceService.speak('decree');

            // Push Enemies
            this.enemies.getChildren().forEach((e: any) => {
                if (e.active) e.setVelocityY(-500);
            });

            // Convert Projectiles to Votes
            const convert = (group: Phaser.Physics.Arcade.Group) => {
                 group.children.each((p: any) => {
                     if (p.active) {
                         // Use ballotGroup or powerups for score
                         const vote = this.ballotGroup.get(p.x, p.y, 'vote');
                         if (vote) {
                             vote.setActive(true);
                             vote.setVisible(true);
                             vote.setVelocityY(100);
                         }
                         p.destroy();
                     }
                     return true;
                 });
            };

            convert(this.fakeNewsGroup);
            convert(this.gavels);
        }
    }

    spawnCeilingBreaker() {
        if (this.ceilingBreakers.countActive(true) > 0) return;
        const breaker = this.ceilingBreakers.get(Phaser.Math.Between(50, this.scale.width - 50), -50, 'ceiling_breaker');
        if (breaker) {
            breaker.setActive(true);
            breaker.setVisible(true);
            breaker.setVelocityY(100);
        }
    }

    triggerUltimate() {
        if (!this.isUnbreakable) {
             this.isUnbreakable = true;
             this.shieldSprite.setVisible(true);
             VoiceService.speak('unbreakable');
             this.createFloatingText(this.player.x, this.player.y, "UNBREAKABLE!", '#ffa500');
             this.time.delayedCall(5000, () => {
                 this.isUnbreakable = false;
                 this.shieldSprite.setVisible(false);
             });
        }
    }

    // Collision Handlers
    hitEnemyPiercing(projectile: any, enemy: any) {
        if (projectile.active && enemy.active) {
            enemy.destroy();
            const points = FractionService.siphon(this, this.activeFractionDrone, 100);
            this.score += points * (this.isInvertedDimension ? 3 : 1);
            if (!((this as any).isCorporateCreditActive)) { this.scoreText.setText(`SCORE: ${this.score}`); }
            this.createFloatingText(enemy.x, enemy.y, "CRUSHED!", '#ffff00');
        }
    }

    hitEnemy(projectile: any, enemy: any) {
        // Check if Niobium crush
        if (projectile === this.player && projectile.getData('isNiobiumCoated')) {
             NiobiumService.crushEnemy(this, projectile, enemy);
             return;
        }
        if (projectile.active && enemy.active) {
            SecretOrderService.breakOrder(this, this.enemies);

            const enemyX = enemy.x;
            const enemyY = enemy.y;

            if (this.isWipingData) {
                const tape = this.blankTapes.get(enemyX, enemyY, 'blank_tape');
                if (tape) {
                    tape.setActive(true);
                    tape.setVisible(true);
                    tape.setVelocityY(100);
                    tape.body.enable = true;
                }
                enemy.destroy();
                if (!(projectile as any).isTitanBeam && !(projectile as any).isAstralBeam && !(projectile as any).isFlashdrive) {
                    projectile.destroy();
                }
                return;
            }

            if (this.isFiscalBreachActive) {
                FiscalBreachService.spawnDebtToken(this, enemyX, enemyY, this.debtTokens);
            }

            if ((projectile as any).isFlashdrive) {
                // Piercing, don't destroy projectile
                enemy.destroy();
                const points = FractionService.siphon(this, this.activeFractionDrone, 300);
                this.score += points * (this.isInvertedDimension ? 3 : 1);
                if (!((this as any).isCorporateCreditActive)) { this.scoreText.setText(`SCORE: ${this.score}`); }
                this.createFloatingText(enemyX, enemyY, "TRUTH DELIVERED!", '#0000ff');
            } else {
                if (!(projectile as any).isTitanBeam && !(projectile as any).isAstralBeam) {
                    projectile.destroy();
                }

                let points = FractionService.siphon(this, this.activeFractionDrone, 100);
                let textStr = "DESTROYED";

                if (enemy.getData('isDebating')) {
                    points *= 2; // Double points for a rebuttal
                    textStr = "REBUTTAL!";
                    const pod = enemy.getData('debatePod');
                    if (pod && pod.active) {
                        pod.destroy(); // Destroy the pod too
                    }
                }

                enemy.destroy();

                this.score += points * (this.isInvertedDimension ? 3 : 1);
                if (!((this as any).isCorporateCreditActive)) { this.scoreText.setText(`SCORE: ${this.score}`); }
                this.createFloatingText(enemyX, enemyY, textStr, '#ffff00');
            }

            if (this.isGravediggerMode) {
                GravediggerService.spawnTombstone(this, this.spaceTombstones, enemyX, enemyY);
            }
        }
    }

    hitPlayer(player: any, enemy: any) {
        if ((this as any).isCarbonite && enemy) {
            CarboniteService.handleDeflection(this, player, enemy);
            return;
        }

        // Niobium protection handles enemy collision like player hit
        if (enemy && player.getData('isNiobiumCoated')) {
             NiobiumService.crushEnemy(this, player, enemy);
             return;
        }
        if (this.isImmortalMode) return;
        // Gripezinha Mechanic check
        const isLargeThreat = enemy && (enemy.texture.key === 'stf_probe' || enemy.texture.key === 'boss' || enemy.texture.key === 'desert_strider' || enemy.texture.key === 'blockade_ship');
        if (AnomalyService.handleCollision(this, player, enemy, isLargeThreat)) {
            return; // Handled by AnomalyService
        }

        if (CloroShieldService.handleHit(this, player)) return;
        if (AthleticConditioningService.handleHit(this, player)) return;

        if (this.isVitalityMode && enemy) {
            if (VitalityService.handleCollision(this, player, enemy)) {
                return;
            }
        }

        if (enemy && enemy.getData && enemy.getData('isAlly')) return; // GeneralService Mechanic
        if (enemy && enemy.getData && enemy.getData('isHacked')) return; // RebellionService Mechanic

        if (this.isVeteranMode || player.isImmune) return; // Invincible in these modes

        if (this.isGatorMode) {
            if (enemy) {
                enemy.destroy();
                this.score += 200 * (this.isInvertedDimension ? 3 : 1); // Melee chomp points
                if (!((this as any).isCorporateCreditActive)) { this.scoreText.setText(`SCORE: ${this.score}`); }
                this.createFloatingText(enemy.x, enemy.y, "CHOMP!", '#00ff00');
            }
            return;
        }

        if (this.isExiled) {
            return; // Intangible
        }

        if (this.isStealthMode && enemy && enemy.texture && ['bullet', 'soundwave', 'disinfo_pulse', 'rocket'].includes(enemy.texture.key)) {
            // Stealth mode ignores projectiles (handled generically if they are just overlaps, but here we can return to not take damage)
            return;
        }

        if (this.isUnbreakable || this.isLegendMode || this.isInSanctuary) {
             if (enemy) enemy.destroy();
             return;
        }

        // Check for Force Awakes
        if (this.truthMeter >= 100 && ForceAwakesService.triggerAwakening(this, this.player)) {
            this.truthMeter = 0; // Consume truth meter
            if (enemy) enemy.destroy();
            return;
        }

        if (ResonanceService.triggerSacrifice(this, this.resonanceDrones, this.player, this.enemies)) {
            // Survived by resonance array sacrifice
            return;
        }

        if (!this.hasResurrected && Math.random() < 0.3) {
             this.hasResurrected = true;
             this.physics.pause();
             this.player.setTint(0x00ffff);
             this.createFloatingText(this.scale.width / 2, this.scale.height / 2, "LEGENDARY REBOOT...", '#00ffff', 40);

             this.time.delayedCall(1500, () => {
                 this.physics.resume();
                 this.player.clearTint();
                 this.isUnbreakable = true;
                 if (enemy) enemy.destroy();

                 this.time.delayedCall(3000, () => {
                     this.isUnbreakable = false;
                 });
             });
             return;
        }

        this.cameras.main.shake(200);
        this.triggerGameOver();
    }

    hitEmaWithPlayer(player: any, ema: any) {
        ema.destroy();
        this.score = Math.max(0, this.score - 500);
        if (!((this as any).isCorporateCreditActive)) { this.scoreText.setText(`SCORE: ${this.score}`); }
        this.createFloatingText(player.x, player.y, "BAD COLLISION!", '#ff0000');
    }

    hitEmaWithEnemy(enemy: any, ema: any) {
        enemy.destroy();
        this.createFloatingText(ema.x, ema.y, "NATURE WINS", '#00ff00');
    }

    hitRedTape(player: any, tape: any) {
        tape.destroy();
        this.player.setVelocity(0, 0); // Stun
        this.createFloatingText(player.x, player.y, "RED TAPE!", '#ff0000');
    }

    hitSacredTire(player: any, tire: any) {
        // Just push back physically, logic handled by collider
        this.createFloatingText(player.x, player.y, "ROADBLOCK!", '#888888', 15);
    }

    hitGagOrder(player: any, order: any) {
        order.destroy();
        if (this.isSilenced || this.isUnbreakable || this.isTitanMode || this.isGatorMode || this.isExiled) return;

        this.isSilenced = true;
        this.player.setTint(0xff0000);
        this.createFloatingText(player.x, player.y - 30, "GAG ORDER! SILENCED!", '#ff0000', 30);
        this.cameras.main.shake(200, 0.02);

        this.time.delayedCall(3000, () => {
            if (this.player && this.player.active) {
                this.isSilenced = false;
                if (!this.isHitchhiking && !this.isUnbreakable) {
                    this.player.clearTint();
                }
                this.createFloatingText(this.player.x, this.player.y - 30, "FREE SPEECH RESTORED!", '#00ff00', 20);
            }
        });
    }

    hitPatriotTruck(player: any, truck: any) {
        if (!this.isHitchhiking) {
            this.isHitchhiking = true;
            this.hitchhikeTruckTarget = truck;
            this.isUnbreakable = true;
            this.player.setTint(0x00ff00);
            this.createFloatingText(player.x, player.y, "HOLD ON TIGHT!", '#ffff00', 30);
            VoiceService.speak('unbreakable'); // Reuse voice

            this.time.delayedCall(5000, () => {
                this.isHitchhiking = false;
                this.hitchhikeTruckTarget = null;
                this.isUnbreakable = false;
                this.player.clearTint();
            });
        }
    }

    hitRain(player: any, rain: any) {
        rain.destroy();
        // dmg
    }

    collectPowerUp(player: any, powerup: any) {
        const isMutagen = powerup.isMutagenVial || powerup.texture.key === 'mutagen_vial';
        const isCarWash = powerup.texture.key === 'car_wash_wave';
        const isSignalFlare = powerup.texture.key === 'signal_flare';

        powerup.destroy();
        if (this.isBanished) {
            BanishedService.convertToZealot(this, player, this.zealots);
        } else if (isMutagen) {
            ReptilianService.transform(this, player);
        } else if (isCarWash) {
            CarWashService.activate(this, player);
        } else if (isSignalFlare) {
            RubberSignalService.activateSignal(this, player, this.treadBeacons, this.enemies);
        } else {
            this.score += 500 * (this.isInvertedDimension ? 3 : 1);
            this.createFloatingText(player.x, player.y, "POWER UP!", '#00ff00');
        }
    }

    collectCoin(player: any, item: any) {
        item.destroy();
        if (this.isBanished) {
            BanishedService.convertToZealot(this, player, this.zealots);
        } else {
            this.score += 100 * (this.isInvertedDimension ? 3 : 1);
            if (!((this as any).isCorporateCreditActive)) { this.scoreText.setText(`SCORE: ${this.score}`); }
            this.createFloatingText(player.x, player.y, "+100", '#ffd700');
        }
    }

    collectNiobium(player: any, item: any) {
        NiobiumService.activate(this, player, item);
    }

    collectFuel(player: any, item: any) {
        item.destroy();
        this.fuelCount++;
        this.createFloatingText(player.x, player.y, `FUEL! ${this.fuelCount}/5`, '#0000ff');
        if (this.fuelCount >= 5) {
             this.fuelCount = 0;
             this.spawnMotociata();
        }
    }

    collectRation(player: any, item: any) {
        item.destroy();
        SurpriseService.triggerCloroShield(this, player);
    }

    collectBallot(player: any, item: any) {
        item.destroy();
        this.truthMeter = Math.min(100, this.truthMeter + 10);
        this.isAuditMode = true;
        this.time.delayedCall(5000, () => this.isAuditMode = false);
        this.createFloatingText(player.x, player.y, "VERIFICATION MODE!", '#00ff00');
    }

    collectPen(player: any, item: any) {
        item.destroy();
        this.pens++;
        this.createFloatingText(player.x, player.y, "PEN ACQUIRED", '#ffd700');
    }

    collectSaberItem(player: any, item: any) {
        item.destroy();
        this.saberSprite.setVisible(true);
        this.time.delayedCall(10000, () => this.saberSprite.setVisible(false));
        this.createFloatingText(player.x, player.y, "SABER!", '#00ff00');
    }

    collectSerum(player: any, item: any) {
        item.destroy();
        if (this.isGatorMode || this.isTitanMode) return;
        this.isGatorMode = true;
        this.player.setTexture('star_gator');
        this.player.body.setSize(50, 110);
        this.createFloatingText(player.x, player.y, "APEX MUTANT!", '#00ff00', 30);
        this.cameras.main.flash(300, 0, 255, 0);

        this.time.delayedCall(10000, () => {
            if (this.player && this.player.active) {
                this.isGatorMode = false;
                if (!this.isTitanMode) {
                    this.player.setTexture('player');
                    this.player.body.setSize(50, 60);
                }
            }
        });
    }

    collectFlashdrive(player: any, item: any) {
        item.destroy();
        this.isUploadingTruth = true;
        this.createFloatingText(player.x, player.y, "DATA STREAM ACTIVE!", '#0000ff', 30);
        this.cameras.main.flash(300, 0, 0, 255);

        this.time.delayedCall(8000, () => {
            this.isUploadingTruth = false;
        });
    }

    collectTractorModule(player: any, item: any) {
        item.destroy();
        this.hasTractorBeam = true;
        this.createFloatingText(player.x, player.y, "TRACTOR BEAM ONLINE!", '#00ffff', 30);

        this.time.delayedCall(10000, () => {
            this.hasTractorBeam = false;
        });
    }

    collectHorn(player: any, item: any) {
        item.destroy();
        this.createFloatingText(player.x, player.y, "DRONE STAMPEDE!", '#8b4513', 30);
        this.cameras.main.shake(300, 0.02);

        // Spawn stampede
        for (let i = 0; i < 5; i++) {
            const x = Phaser.Math.Between(50, this.scale.width - 50);
            const y = this.scale.height + Phaser.Math.Between(50, 200);
            const cattle = this.spaceCattleGroup.get(x, y, 'space_cattle');

            if (cattle) {
                cattle.setActive(true);
                cattle.setVisible(true);
                cattle.setDepth(15); // Show above other elements mostly

                // Point upwards since texture was drawn rightwards
                cattle.setAngle(-90);

                // Move rapidly upwards
                cattle.setVelocityY(-400 - Phaser.Math.Between(0, 100));
                cattle.body.enable = true;
            }
        }
    }

    collectCompass(player: any, item: any) {
        item.destroy();
        this.createFloatingText(player.x, player.y, "HOLOGRAPHIC NAVIGATOR!", '#ffd700', 30);
        this.cameras.main.flash(300, 255, 215, 0);

        // Convert active hazards
        const convertToScore = (group: Phaser.Physics.Arcade.Group) => {
            const activeHazards = group.getChildren().filter((hazard: any) => hazard.active);
            activeHazards.forEach((hazard: any) => {
                if (hazard && hazard.active) {
                    // Use the existing coins group which is used for powerups/score
                    const drop = this.coins.get(hazard.x, hazard.y, 'golden_drop');
                    if (drop) {
                        drop.setActive(true);
                        drop.setVisible(true);
                        drop.setVelocityY(100);
                        drop.body.enable = true;
                    }
                    hazard.destroy();
                }
            });
        };

        convertToScore(this.fakeNewsGroup);
        convertToScore(this.gavels);
        convertToScore(this.soundwaves);
        convertToScore(this.disinfoPulses);
        convertToScore(this.rockets);
    }

    collectCloak(player: any, item: any) {
        item.destroy();
        this.isStealthMode = true;
        this.player.setAlpha(0.3);
        this.createFloatingText(player.x, player.y, "STEALTH MODE!", '#555555', 30);

        this.time.delayedCall(8000, () => {
            if (this.player && this.player.active) {
                this.isStealthMode = false;
                this.player.setAlpha(1);
            }
        });
    }

    collectGoldenFaucet(player: any, item: any) {
        item.destroy();
        GoldenFaucetService.activate(this, player, this.taxOrbs);
        GoldenShowerService.activate(this, player, this.mythicDrops);
    }

    collectCarbonite(player: any, item: any) {
        item.destroy();
        CarboniteService.activate(this, player);
    }

    hitRogueBlade(player: any, item: any) {
        item.destroy();
        if (this.isUnbreakable || this.isLegendMode || this.isGatorMode) return;
        this.cameras.main.shake(300, 0.05);
        this.createFloatingText(player.x, player.y, "CRITICAL HIT!", '#ff0000', 30);
        this.score = Math.max(0, this.score - 2000);
        if (!((this as any).isCorporateCreditActive)) { this.scoreText.setText(`SCORE: ${this.score}`); }

        // Massive hit, acts as a hit if low on other defenses
        this.hitPlayer(player, null);
    }

    collectBriefcase(player: any, item: any) {
        item.destroy();
        this.createFloatingText(player.x, player.y, "VANGUARD ASSEMBLED", '#ffff00');
        VoiceService.speak('cabinet');
    }

    collectOrangeDrone(player: any, item: any) {
        item.destroy();
        this.truthMeter = Math.min(100, this.truthMeter + 20);
        this.createFloatingText(player.x, player.y, "INTEL ACQUIRED!", '#ffa500');
    }

    collectHolocron(player: any, item: any) {
        item.destroy();
        ExileService.activate(this, player);
    }

    collectFourLines(player: any, item: any) {
        item.destroy();
        this.createFloatingText(player.x, player.y, "4-LINE DEFENSE!", '#00ff00', 30);
        this.activateFourLines();
    }

    activateFourLines() {
        // Spawn 4 wide green beams from the bottom of the screen moving up
        const startY = this.scale.height + 100;
        const spacing = 60;
        for(let i=0; i<4; i++) {
            const line = this.add.rectangle(this.scale.width / 2, startY + (i * spacing), this.scale.width * 1.5, 20, 0x00ff00);
            this.physics.add.existing(line);
            const body = line.body as Phaser.Physics.Arcade.Body;
            body.setAllowGravity(false);
            body.setVelocityY(-400);
            this.fourLinesActiveGroup.add(line);

            // Clean up when they go off-screen
            this.time.delayedCall(5000, () => {
                if(line.active) line.destroy();
            });
        }
    }

    hitSaber(saber: any, enemy: any) {
        enemy.destroy();
        this.createFloatingText(enemy.x, enemy.y, "SLASH!", '#ffff00');
    }

    private finishRun(bossBeaten = false): void {
        if (this.runFinished) return;
        this.runFinished = true;
        const earned = Math.floor(this.creditsScore);
        if (earned > 0) StorageService.addCredits(earned);
        for (const id of intelEarned(this.sectorKey, this.score, bossBeaten)) StorageService.unlockIntel(id);
    }

    triggerGameOver() {
        this.finishRun();
        this.scene.start('HangarScene');
    }

    issueDecree() {
        if (!this.player || !this.player.active) return;

        const r = Math.random();
        VoiceService.speak('decree');

        if (r < 0.15) {
            // CENSORSHIP DECREE
            this.createFloatingText(this.scale.width / 2, this.scale.height / 2, "CENSORSHIP INCOMING!", '#ff0000', 40);
            for (let i = 0; i < 3; i++) {
                const enemy = this.enemies.get(this.player.x + Phaser.Math.Between(-100, 100), -50, 'enemy');
                if (enemy) {
                    enemy.setActive(true);
                    enemy.setVisible(true);
                    enemy.setVelocityY(this.gameSpeed + 200);
                    enemy.setTint(0xff0000); // Red tinted for censorship
                }
            }
        } else if (r < 0.3) {
            // HYPERDRIVE / 72 HOUR DECREE
            HyperwaitService.activate(this);
        } else if (r < 0.5) {
            // TAX HIKE
            this.createFloatingText(this.scale.width / 2, this.scale.height / 2, "FUNDS SIPHONED!", '#ff0000', 40);
            this.score = Math.floor(this.score * 0.9);
            if (!((this as any).isCorporateCreditActive)) { this.scoreText.setText(`SCORE: ${this.score}`); }
            this.creditsScore = Math.floor(this.creditsScore * 0.9);
            this.creditsText.setText(`CREDITS: ${this.creditsScore}`);
        } else if (r < 0.75) {
            // BLACKOUT DECREE (Apagão de Dados)
            this.createFloatingText(this.scale.width / 2, this.scale.height / 2, "SIGNAL LOST!", '#ff0000', 40);
            this.cameras.main.shake(500, 0.02);
            this.scoreText.setVisible(false);
            this.creditsText.setVisible(false);
            this.creditsBarFill.setVisible(false);
            this.truthBarFill.setVisible(false);
            this.stanceText.setVisible(false);

            this.time.delayedCall(7000, () => {
                [this.scoreText, this.creditsText, this.creditsBarFill, this.truthBarFill, this.stanceText].forEach(uiElement => {
                    if (uiElement) {
                        uiElement.setVisible(true);
                    }
                });
                this.createFloatingText(this.scale.width / 2, this.scale.height / 2, "SIGNAL RESTORED", '#00ff00', 30);
            });
        } else if (r < 0.8) {
            // FREEDOM OF SPEECH
            this.createFloatingText(this.scale.width / 2, this.scale.height / 2, "TRUTH UNLEASHED!", '#00ff00', 40);
            this.truthMeter = 100;
        } else {
            // CHAMBER OF ECHOES
            this.createFloatingText(this.scale.width / 2, this.scale.height / 2, "THE SENATE'S ECHO!", '#ff0000', 40);
            this.isEchoChamberActive = true;
            this.cameras.main.shake(500, 0.02);
            this.echoChamberOverlay.setStrokeStyle(20, 0xff0000, 0.8);

            // Give player some side-bouncing bullets to show off effect
            this.bullets.children.each((b: any) => {
                if (b.active) b.setVelocityX(Phaser.Math.Between(-200, 200));
                return true;
            });
            this.fakeNewsGroup.children.each((fn: any) => {
                if (fn.active) fn.setVelocityX(Phaser.Math.Between(-200, 200));
                return true;
            });

            this.time.delayedCall(15000, () => {
                this.isEchoChamberActive = false;
                this.echoChamberOverlay.setStrokeStyle(10, 0xff0000, 0);
                this.createFloatingText(this.scale.width / 2, this.scale.height / 2, "ECHOES FADE...", '#00ff00', 30);
            });
        }
    }

    spawnBoss() {
        if (this.bossActive) return;
        this.bossActive = true;
        this.boss.setPosition(this.scale.width / 2, -200);
        this.boss.setVelocity(0, 50);
        this.boss.setVisible(true);
        this.bossState = BossState.MOVING;
        this.bossHealth = 500;
        this.bossMaxHealth = 500;

        // UI
        this.bossHealthBar = this.add.graphics();
        this.bossHealthBar.setDepth(100);
        VoiceService.speak('boss');
    }

    updateBoss(time: number, delta: number) {
        if (!this.bossActive) return;

        // Draw HP
        this.bossHealthBar.clear();
        this.bossHealthBar.fillStyle(0x000000, 0.8);
        this.bossHealthBar.fillRect(this.scale.width/2 - 150, 80, 300, 30);
        this.bossHealthBar.fillStyle(0xff0000, 1);
        this.bossHealthBar.fillRect(this.scale.width/2 - 150, 80, 300 * (Math.max(0, this.bossHealth)/this.bossMaxHealth), 30);
        this.bossHealthBar.lineStyle(2, 0xffffff, 1);
        this.bossHealthBar.strokeRect(this.scale.width/2 - 150, 80, 300, 30);

        // State Machine
        if (this.bossPhase === 2 && Math.random() < 0.05) {
             this.truthMeter = Math.max(0, this.truthMeter - 1);
             if (Math.random() < 0.1) { // Only show text occasionally to avoid clutter
                 this.createFloatingText(this.player.x, this.player.y - 20, "-TRUTH", '#ff0000', 16);
             }
        }

        if (this.bossState === BossState.MOVING) {
             if (this.boss.y >= 200) {
                 this.boss.setVelocity(0, 0);
                 this.bossState = BossState.IDLE;
                 this.bossTimer = time + 2000;
             }
        } else if (this.bossState === BossState.IDLE) {
             if (time > this.bossTimer) {
                 // Pick random attack
                 const r = Math.random();
                 if (r < 0.3) this.bossState = BossState.ATTACK_NEWS;
                 else if (r < 0.6) this.bossState = BossState.ATTACK_GAVEL;
                 else if (r < 0.8) this.bossState = BossState.ATTACK_BEAM;
                 else this.bossState = BossState.ATTACK_GOLDEN;
             }
             // Hover
             this.boss.y = 200 + Math.sin(time * 0.003) * 20;
             this.boss.x = this.scale.width/2 + Math.cos(time * 0.001) * 150;
        } else if (this.bossState === BossState.ATTACK_NEWS) {
             this.fireFakeNews();
             this.bossState = BossState.IDLE;
             this.bossTimer = time + 3000;
        } else if (this.bossState === BossState.ATTACK_GAVEL) {
             this.spawnGavels();
             this.bossState = BossState.IDLE;
             this.bossTimer = time + 4000;
        } else if (this.bossState === BossState.ATTACK_BEAM) {
             this.fireBeam();
             this.bossState = BossState.IDLE;
             this.bossTimer = time + 5000;
        } else if (this.bossState === BossState.ATTACK_GOLDEN) {
             SurpriseService.fireGoldenShower(this, this.boss, this.fakeNewsGroup);
             this.bossState = BossState.IDLE;
             this.bossTimer = time + 4000;
        }
    }

    bossHit(amount: number) {
        if (!this.bossActive) return;
        this.bossHealth -= amount;
        this.createFloatingText(this.boss.x, this.boss.y, `-${amount}`, '#ff0000');

        if (this.bossHealth <= 0) {
            if (this.bossPhase === 1) {
                this.bossPhase = 2;
                this.boss.setTexture('gavel');
                this.bossHealth = 1000;
                this.bossMaxHealth = 1000;
                this.bossState = BossState.IDLE;
                this.bossTimer = this.time.now + 2000;
                this.createFloatingText(this.scale.width/2, this.scale.height/2, "THE CORE OVERSEER AWAKENS!", '#ff0000', 40);
                VoiceService.speak('boss'); // re-announce boss
            } else {
                this.bossActive = false;
                this.boss.destroy();
                this.bossHealthBar.clear();
                this.createFloatingText(this.scale.width/2, this.scale.height/2, "THE EYE CLOSES!", '#00ff00', 50);
                VoiceService.speak('win');
                this.score += 10000 * (this.isInvertedDimension ? 3 : 1);
                this.finishRun(true);
                this.time.delayedCall(4000, () => this.scene.start('HangarScene'));
            }
        }
    }

    fireFakeNews() {
        const words = ['VOID', 'DISTORT', 'ILLUSION', 'ERASE'];
        const word = words[Math.floor(Math.random() * words.length)];
        // Create a sprite using the 'fake_news' texture but maybe overlay text?
        // For now just use the texture
        const projectile = this.fakeNewsGroup.get(this.boss.x, this.boss.y + 50, 'fake_news');
        if (projectile) {
            projectile.setActive(true);
            projectile.setVisible(true);
            const target = DecoyService.getTarget(this, this.player);
            this.physics.moveToObject(projectile, target, 300);
            this.tweens.add({
                targets: projectile,
                angle: 360,
                duration: 2000,
                repeat: -1
            });
        }
        this.createFloatingText(this.boss.x, this.boss.y + 50, word, '#ff0000', 30);
    }

    spawnGavels() {
        for(let i=0; i<3; i++) {
            const gavel = this.gavels.get(this.boss.x + (i-1)*50, this.boss.y + 50, 'gavel');
            if (gavel) {
                gavel.setActive(true);
                gavel.setVisible(true);
                const target = DecoyService.getTarget(this, this.player);
                this.physics.moveToObject(gavel, target, 200);
            }
        }
    }

    fireBeam() {
        const target = DecoyService.getTarget(this, this.player);
        const beamX = target === this.activeDecoy && target ? target.x : this.boss.x;
        const beam = this.add.rectangle(beamX, this.boss.y + 500, 40, 1000, 0xff0000);
        this.physics.add.existing(beam);
        (beam.body as Phaser.Physics.Arcade.Body).setAllowGravity(false);
        this.tweens.add({
            targets: beam,
            scaleX: 2,
            alpha: 0,
            duration: 1000,
            onComplete: () => beam.destroy()
        });

        if (Math.abs(this.player.x - beamX) < 50) {
             this.hitPlayer(this.player, null);
        }
    }

    spawnMotociata() {
        this.createFloatingText(this.scale.width/2, this.scale.height/2, "SPEEDER SQUADRON!", '#00ff00', 40);
        VoiceService.speak('convoy');

        // V Formation
        const offsets = [{x:-60, y:20}, {x:-30, y:0}, {x:30, y:0}, {x:60, y:20}];

        offsets.forEach(off => {
            const moto = this.convoyGroup.get(this.player.x + off.x, this.player.y + off.y, 'motociata_unit');
            if (moto) {
                moto.setActive(true);
                moto.setVisible(true);
                moto.setDepth(9);
                (moto as any).offsetX = off.x;
                (moto as any).offsetY = off.y;
                moto.setImmovable(true);
            }
        });

        this.time.delayedCall(15000, () => {
             this.convoyGroup.clear(true, true);
        });
    }

    activateTitanProtocol() {
        if (this.isTitanMode) return;
        this.isTitanMode = true;
        this.truthMeter = 0;
        this.truthBarFill.width = 0;

        // Visual Transformation
        this.player.setTexture('titan');
        this.player.body.setSize(100, 120);
        this.player.setTint(0xffd700);

        VoiceService.speak('titan');
        this.createFloatingText(this.player.x, this.player.y, "TITAN MODE!", '#ffd700', 40);

        // Timer to revert
        this.time.delayedCall(10000, () => {
            if (this.player && this.player.active) {
                this.isTitanMode = false;
                this.player.setTexture('player');
                this.player.body.setSize(50, 60); // Reset size
                this.player.clearTint();
            }
        });
    }

    fireSOSFlare() {
        // Fire flare projectile
        const flare = this.bullets.get(this.player.x, this.player.y - 20, 'signal_flare');
        if (flare) {
            flare.setActive(true);
            flare.setVisible(true);
            flare.setVelocityY(-400);
            flare.setTint(0x00ff00);

            this.createFloatingText(this.player.x, this.player.y - 50, "SENDING SIGNAL...", '#00ff00', 20);

            // Wait for flare to reach top of screen, then summon cruiser
            this.time.delayedCall(1500, () => {
                SurpriseService.summonAlliedCruiser(this, this.player, this.enemies, this.milkGroup);
            });
        }

        // Reset after a long cooldown
        this.time.delayedCall(30000, () => {
            this.sosTriggered = false;
        });
    }

    fireTitanBeam() {
        const beam = this.bullets.get(this.player.x, this.player.y - 60, 'titan_beam');
        if (beam) {
            beam.setActive(true);
            beam.setVisible(true);
            beam.setVelocityY(-1000);
            beam.setDepth(15);
            (beam as any).isTitanBeam = true;
        }
    }
}
