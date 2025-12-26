// Exclude<U,V> -> remove from U those member assinable to V

// Extract<U,V>  -> Keep

type EventType1 = "click" | "submit" | "hover" | "keydown";
type EventType2 = Exclude<EventType1, "keydown">;

function handleEvent(e: EventType2) {
  console.log(e);
}

handleEvent("click");
