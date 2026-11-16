export interface RoomProperties {
    max_occupancy: number;
    min_stay: number;
    rooms: number;
    bathrooms: number;
    cancellation_policy: string;
    refund_policy: string;
    bed_type: string;
    allowed_pets: string;
    room_size: string;
    view: string;
    bathroom: string;
    amenities: string[];
}

export interface Room {
    id: string;
    seo_tags: string;
    name: string;
    price: string;
    featured_image: string;
    alt: string;
    properties: RoomProperties;
    gallery: string[];
}

export const PROPERTY_ICONS: Record<string, string> = {
    max_occupancy: "👤",
    min_stay: "📅",
    rooms: "🚪",
    bathrooms: "🛁",
    bed_type: "🛏",
    allowed_pets: "🐾",
    room_size: "📐",
    view: "🏔",
};

export const PROPERTY_LABELS: Record<string, string> = {
    max_occupancy: "Max Guests",
    min_stay: "Min Stay",
    rooms: "Rooms",
    bathrooms: "Bathrooms",
    bed_type: "Bed Type",
    allowed_pets: "Pets",
    room_size: "Room Size",
    view: "View",
};

export const QUICK_PROPS: string[] = [
    "max_occupancy",
    "bed_type",
    "room_size",
    "view",
    "bathrooms",
    "allowed_pets",
];