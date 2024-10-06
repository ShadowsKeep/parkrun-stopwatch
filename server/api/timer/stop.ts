export default defineEventHandler(async (event) => {
  try {
    const { event_id, finish_time } = await readBody(event);

    if (!event_id || !finish_time) {
      throw new Error("Missing required fields");
    }

    // Update the event to add the finish time
    const stopEvent = await useDrizzle()
      .update(tables.events)
      .set({
        finishTime: finish_time,
      })
      .where(eq(tables.events.id, event_id)) // Update the correct event by ID
      .returning()
      .get();

    return stopEvent;
  } catch (error) {
    console.error("Database update error:", error);
    return { error: "Failed to log end of event" };
  }
});
