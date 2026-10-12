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
}