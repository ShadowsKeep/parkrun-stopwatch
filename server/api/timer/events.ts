export default defineEventHandler(async (event) => {
  try {
    // Get the event ID from the request parameters (if provided)
    const { id } = event.context.params;

    if (id) {
      // Fetch a specific event by ID
      const eventDetails = await useDrizzle()
        .select()
        .from(tables.events)
        .where(tables.events.id.equals(id))
        .get();

      // Log the fetched event details
      console.log("Fetched event:", JSON.stringify(eventDetails, null, 2));

      // Return the event details or an empty object if not found
      return eventDetails || {};
    } else {
      // Fetch all events from the database
      const events = await useDrizzle().select().from(tables.events).all();

      // Log the number of fetched events and the events themselves
      console.log("Number of fetched events:", events.length);
      console.log("Fetched events:", JSON.stringify(events, null, 2));

      // Ensure the result is an array
      return Array.isArray(events) ? events : []; // Return an empty array if it's not an array
    }
  } catch (error) {
    console.error("Error fetching events:", error);
    return { error: "Failed to fetch events" };
  }
});
