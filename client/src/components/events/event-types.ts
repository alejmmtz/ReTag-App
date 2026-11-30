type EventImage = {
  id: number;
  url: string;
  isCover: boolean;
};

export type StoreImage = EventImage & { isProfile: boolean };

export type EventStore = {
  id: string;
  userId: string;
  storeName: string;
  images?: StoreImage[];
};

export type EventListItem = {
  id: string;
  title: string;
  startsAt: string;
  endsAt: string;
  participantsCount?: number;
  images?: EventImage[];
  store?: Pick<EventStore, 'id' | 'storeName'>;
};

export type Event = EventListItem & {
  description: string;
  status: string;
  location?: string;
  capacity?: number | null;
  participantsCount: number;
  store?: EventStore;
};

export function getEventCoverUrl(images: EventListItem['images']) {
  return images?.find((image) => image.isCover && image.url)?.url
    ?? images?.find((image) => image.url)?.url;
}

export type CurrentUser = {
  id: string;
};
