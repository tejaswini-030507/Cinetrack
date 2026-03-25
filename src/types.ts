export interface Movie {
  id: string;
  title: string;
  releaseDate: string;
  genre: string[];
  synopsis: string;
  posterUrl: string;
  director: string;
  cast: string[];
}

export type Month = 
  | 'January' | 'February' | 'March' | 'April' 
  | 'May' | 'June' | 'July' | 'August' 
  | 'September' | 'October' | 'November' | 'December';
