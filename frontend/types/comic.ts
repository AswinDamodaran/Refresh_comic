export interface Comic {
  id: number;
  title: string;
  description: string;
  genre: string | null;
  cover_image_url: string;
  banner_image_url: string;
  views: number;
  created_at: string;
  updated_at: string;
  rating_average: number;
  rating_count: number;
  rating_is_sample: boolean;
}

export interface ComicPage {
  items: Comic[];
  total: number;
  page: number;
  limit: number;
}

export interface ComicDetail extends Comic {
  chapters: Array<{ id: number; chapter_number: number; title: string | null; created_at: string }>;
}
