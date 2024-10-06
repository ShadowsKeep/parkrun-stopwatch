import { defineEventHandler, getQuery } from "h3";
import { eq } from "drizzle-orm";

// Define the expected Event type
interface Event {
  id: number;
  name: string;
  startTime: string | null;
  finishTime: string | null;
  createdAt: Date;
}

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event);
    const id = query.id ? Number(query.id) : null;

    if (id) {
      // Fetch a specific event by ID
      const eventDetails = (await useDrizzle()
        .select()
        .from(tables.events)
        .where(eq(tables.events.id, id))
        .get()) as Event | null;

      if (!eventDetails) {
        return { error: "Event not found" };
      }

      // Return the event details
      return eventDetails;
    } else {
      // Fetch all events if no ID is provided
      const events = (await useDrizzle()
        .select()
        .from(tables.events)
        .all()) as Event[];

      // Ensure we return an array
      return Array.isArray(events) ? events : [];
    }
  } catch (error) {
    console.error("Error fetching events:", error);
    return { error: "Failed to fetch events" };
  }
});
