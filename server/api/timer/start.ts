export default defineEventHandler(async (event) => {
  try {
    const { name, start_time } = await readBody(event);

    if (!name || !start_time) {
      throw new Error("Missing required fields");
    }

    // Insert a new event with the start time
    const startEvent = await useDrizzle()
      .insert(tables.events)
      .values({
        name: name,
        startTime: start_time,
        finishTime: null, // Finish time is null for now
        createdAt: new Date(), // Log the creation timestamp
      })
      .returning()
      .get();

    console.log("Inserted event:", startEvent); // Log the response

    return {
      id: startEvent.id,
      name: startEvent.name,
      startTime: startEvent.startTime,
      finishTime: startEvent.finishTime,
      createdAt: startEvent.createdAt,
    };
  } catch (error) {
    console.error("Database insert error:", error);
    return { error: "Failed to log start of event" };
  }
});
