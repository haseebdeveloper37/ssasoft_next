import { services } from "@/lib/nav";
import { serviceCards } from "@/lib/serviceCards";

/** Every service URL used in the header menu and on the services grid, keyed by its href. */
export const servicePages = new Map<string, { title: string; description?: string }>();
for (const category of services) {
  servicePages.set(category.href, { title: category.label });
  for (const item of category.items) servicePages.set(item.href, { title: item.label });
}
for (const card of serviceCards) {
  if (card.href) servicePages.set(card.href, { title: card.title, description: card.description });
}
