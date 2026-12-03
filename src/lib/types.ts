export type Draw = { cardId: number; upright: boolean };

export type PosterStyle = "dawn" | "night" | "paper" | "sticker";

export type Save = {
  v: 2;
  entered: boolean;
  draws: Record<string, Draw>;
  muted: boolean;
  posterStyle: PosterStyle;
  rewardSeen: string[];
  /** True only for the demonstration journey, never for a normal first open. */
  seeded: boolean;
  /** Shows the demonstration reset control. Production first-run stays false. */
  demo: boolean;
};

export type TabId = "today" | "library" | "journey";

export type View =
  | { name: "gate" }
  | { name: "today" }
  | { name: "shuffle" }
  | { name: "fan"; cards: Draw[]; selected: number | null }
  | { name: "reveal"; card: Draw }
  | { name: "reading"; card: Draw; mode: "settle" | "review"; date: string; from: "today" | "journey" | "reveal" }
  | { name: "library" }
  | { name: "detail"; cardId: number }
  | { name: "journey" }
  | { name: "poster"; card: Draw; date: string; back: "reading" | "detail"; from: "today" | "journey" | "reveal" };
