/** Keep the sector IDs and shard counts stable across saved games. */
export type SectorId = 'origin' | 'ventures' | 'forge' | 'arcade' | 'track' | 'uplink';

export interface SectorDef {
  id: SectorId;
  index: number;
  code: string;
  name: string;
  subtitle: string;
  form: 'knot' | 'twin' | 'reactor' | 'cabinet' | 'spine' | 'beacon';
  color: number;
  position: [number, number, number];
  shards: number;
  /** The same field notes appear in the game and in the standalone guide. */
  note: string;
  detail: string;
  bonus: string;
}

export const sectors: SectorDef[] = [
  {
    id: 'origin',
    index: 0,
    code: 'SEC-01',
    name: 'ORIGIN',
    subtitle: 'Flight path',
    form: 'knot',
    color: 0x4de1c1,
    position: [0, 0, -260],
    shards: 5,
    note: 'The first prototype let you fly anywhere. It was easy to miss the whole game.',
    detail: 'I ran a single curve through all six gates. The ship follows that rail while you steer across it. Every turn now brings the next fight into view.',
    bonus: 'The engine samples the curve in 3,000 steps to measure distance. Equal time at cruising speed covers equal ground, even in a tight bend.',
  },
  {
    id: 'ventures',
    index: 1,
    code: 'SEC-02',
    name: 'VENTURES',
    subtitle: 'Chase camera',
    form: 'twin',
    color: 0xff3d81,
    position: [-190, 40, -700],
    shards: 6,
    note: 'Bank hard and the ship slips sideways before the camera catches up.',
    detail: 'That small delay gives the ship weight. I aimed the camera down the rail and gave it just a fraction of the ship’s roll so the horizon stays easy to read.',
    bonus: 'Hold boost. The lens widens from 66° to 84° as the camera drops and pulls back. The gates rush past the edges of the frame.',
  },
  {
    id: 'forge',
    index: 2,
    code: 'SEC-03',
    name: 'THE FORGE',
    subtitle: 'Enemy design',
    form: 'reactor',
    color: 0x8b5cf6,
    position: [150, -30, -1180],
    shards: 7,
    note: 'The violet ships disappeared against the violet towers.',
    detail: 'I gave hostile ships a red-orange palette across all six sectors. As the wave arrives, the scenery and your own engines dim to keep the threats in focus.',
    bonus: 'Watch how each silhouette moves. Drones drift, weavers sweep across the lane, lancers charge and sentries hold position to fire.',
  },
  {
    id: 'arcade',
    index: 3,
    code: 'SEC-04',
    name: 'ARCADE',
    subtitle: 'Impact timing',
    form: 'cabinet',
    color: 0xffb454,
    position: [-160, 60, -1660],
    shards: 6,
    note: 'For a split second after a hit, the game runs on two clocks.',
    detail: 'Breaking a node slows the flight and debris to 15% speed. I kept the camera on real time so it can recoil while the fragments are still hanging in the air.',
    bonus: 'The shockwave starts at the point of impact. A shader bends the image in a ring that expands from that spot, even far off center.',
  },
  {
    id: 'track',
    index: 4,
    code: 'SEC-05',
    name: 'TRACK',
    subtitle: 'Adaptive score',
    form: 'spine',
    color: 0x5b9cff,
    position: [190, 10, -2140],
    shards: 6,
    note: 'Listen for the drums dropping out as you open a field note.',
    detail: 'The browser synthesizes the score live. Seven layers fade in and out as the flight shifts between open road, combat and a moment to read.',
    bonus: 'The grid flashes on the kick drum. The scheduler works ahead, so the floor checks the audio clock for the last kick you actually heard.',
  },
  {
    id: 'uplink',
    index: 5,
    code: 'SEC-06',
    name: 'UPLINK',
    subtitle: 'Return flight',
    form: 'beacon',
    color: 0x4de1c1,
    position: [0, -20, -2620],
    shards: 5,
    note: 'On early replays the ship flew straight past every open gate.',
    detail: 'I turned cleared sectors into express lanes. The game skips their waves and raises cruising speed from 68 to 110 m/s, then stops to let you read the note again.',
    bonus: 'Shard IDs, XP and awards stay in this browser. Restarting the flight keeps that record. Reset progress wipes it and restores the fights.',
  },
];

export const sectorById = new Map<SectorId, SectorDef>(sectors.map((s) => [s.id, s]));
export const totalShards = sectors.reduce((n, s) => n + s.shards, 0);
