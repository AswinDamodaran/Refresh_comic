export interface Chapter {
  id: number;
  comic_id: number;
  chapter_number: number;
  title: string;
  created_at: string;
}

export interface ChapterPage {
  id: number;
  chapter_id: number;
  page_number: number;
  image_url: string;
}

export interface ChapterDetail extends Chapter {
  pages: ChapterPage[];
}
