export type MediaKind = 'gallery' | 'photo' | 'audio' | 'file' | 'event' | 'note';

export interface UploadedPhoto {
  id: string;
  blob?: Blob;
  thumbBlob?: Blob;
  r2Key?: string;
  thumbKey?: string;
  url?: string;
  thumbUrl?: string;
  eventId?: string;
  albumId?: string;
  fileName: string;
  mimeType: string;
  size: number;
  timestamp?: number;
  createdAt: number;
}

export interface MediaItem {
  id: string;
  kind: MediaKind;
  title: string;
  description: string;
  mimeType: string;
  fileName?: string;
  fileSize?: number;
  blob?: Blob;
  coverKey?: string;
  coverUrl?: string;
  albumId?: string;
  multiAlbumId?: string;
  showOnMainSite?: boolean;
  realPhotoCount?: number;
  photosLoaded?: boolean;
  photos?: UploadedPhoto[];
  eventDate?: string;
  location?: string;
  tags: string[];
  albumIds: string[];
  favorite: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface Album {
  id: string;
  name: string;
  description: string;
  aliasIds?: string[];
  posterBlob?: Blob;
  posterMimeType?: string;
  posterName?: string;
  coverKey?: string;
  coverUrl?: string;
  heroKey?: string;
  heroUrl?: string;
  isDefault?: boolean;
  photos?: UploadedPhoto[];
  eventDate?: string;
  location?: string;
  coverItemId?: string;
  realPhotoCount?: number;
  photosLoaded?: boolean;
  favorite: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface MultiAlbumEvent {
  id: string;
  name: string;
  description: string;
  posterBlob?: Blob;
  posterMimeType?: string;
  posterName?: string;
  coverKey?: string;
  coverUrl?: string;
  realPhotoCount?: number;
  photosLoaded?: boolean;
  photos?: UploadedPhoto[];
  eventDate?: string;
  location?: string;
  favorite: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface MultiAlbum {
  id: string;
  name: string;
  description: string;
  posterBlob?: Blob;
  posterMimeType?: string;
  posterName?: string;
  coverKey?: string;
  coverUrl?: string;
  eventDate?: string;
  location?: string;
  albumIds: string[];
  events?: MultiAlbumEvent[];
  favorite: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface LinkGallery {
  id: string;
  name: string;
  description: string;
  slug: string;
  coverKey?: string;
  coverUrl?: string;
  eventIds: string[];
  eventDate?: string;
  location?: string;
  favorite: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface PhotographerAbout {
  name: string;
  studio: string;
  tagline?: string;
  badgeLabel?: string;
  bio: string;
  phone: string;
  email: string;
  city: string;
  avatarKey?: string;
  avatarUrl?: string;
  instagram?: string;
  website?: string;
}

export const DEFAULT_ABOUT: PhotographerAbout = {
  name: 'Zeno Gallery Studio',
  studio: 'ZenoGallery Photography',
  tagline: 'Event & Fine Art Photography',
  badgeLabel: '',
  bio: 'Capturing unforgettable events and timeless memories.',
  phone: '',
  email: '',
  city: '',
  avatarKey: '',
  avatarUrl: '',
  instagram: '',
  website: '',
};

export interface AppSettings {
  defaultViewMode: 'grid' | 'list';
  sortBy: 'newest' | 'oldest' | 'title';
  confirmDelete: boolean;
  libraryName: string;
  logoKey?: string;
  logoUrl?: string;
  publicGalleryUrl?: string;
}

export const DEFAULT_SETTINGS: AppSettings = {
  defaultViewMode: 'grid',
  sortBy: 'newest',
  confirmDelete: true,
  libraryName: 'Zeno Gallery',
  logoKey: '',
  logoUrl: '',
  publicGalleryUrl: 'https://sync.zenogallery.in',
};

export interface EventPhotoCountSummary {
  id: string;
  title: string;
  albumId: string;
  showOnMainSite: boolean;
  realPhotoCount: number;
}

export interface PhotoCountsReport {
  totalCount: number;
  events: EventPhotoCountSummary[];
}

export type TopTab = 'home' | 'search' | 'saved' | 'settings';

export type Route =
  | { screen: 'home' }
  | { screen: 'search'; initialQuery?: string }
  | { screen: 'saved' }
  | { screen: 'settings' }
  | { screen: 'gallery'; filterKind?: MediaKind | 'all' }
  | { screen: 'albums' }
  | { screen: 'album-detail'; albumId: string }
  | { screen: 'public-album'; albumId: string }
  | { screen: 'link-gallery'; slug: string }
  | { screen: 'admin' }
  | { screen: 'multi-albums' }
  | { screen: 'multi-album-detail'; multiAlbumId: string }
  | { screen: 'multi-event-detail'; multiAlbumId: string; eventId: string }
  | { screen: 'item-detail'; itemId: string };

export type FabActionKind = 'gallery' | 'album' | 'multi-album';

export interface StorageStats {
  itemCount: number;
  albumCount: number;
  multiAlbumCount: number;
  favoriteCount: number;
  totalBytes: number;
}
