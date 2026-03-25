import { Movie } from './types';

export const INITIAL_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Avatar: Fire and Ash',
    releaseDate: '2026-12-18',
    genre: ['Sci-Fi', 'Action', 'Adventure'],
    synopsis: 'The third installment in James Cameron\'s Avatar franchise, exploring new regions of Pandora and the "Ash People."',
    posterUrl: 'https://picsum.photos/seed/avatar3/400/600',
    director: 'James Cameron',
    cast: ['Sam Worthington', 'Zoe Saldaña', 'Sigourney Weaver']
  },
  {
    id: '2',
    title: 'Avengers: Doomsday',
    releaseDate: '2026-05-01',
    genre: ['Action', 'Sci-Fi', 'Adventure'],
    synopsis: 'Earth\'s mightiest heroes face a new cosmic threat that could reshape the multiverse forever.',
    posterUrl: 'https://picsum.photos/seed/avengers5/400/600',
    director: 'Anthony Russo, Joe Russo',
    cast: ['Robert Downey Jr.', 'Benedict Cumberbatch', 'Tom Holland']
  },
  {
    id: '3',
    title: 'The Super Mario Bros. Movie 2',
    releaseDate: '2026-04-03',
    genre: ['Animation', 'Adventure', 'Comedy'],
    synopsis: 'Mario and Luigi return for a new adventure across the Mushroom Kingdom and beyond.',
    posterUrl: 'https://picsum.photos/seed/mario2/400/600',
    director: 'Aaron Horvath, Michael Jelenic',
    cast: ['Chris Pratt', 'Anya Taylor-Joy', 'Charlie Day']
  },
  {
    id: '4',
    title: 'Project Hail Mary',
    releaseDate: '2026-03-20',
    genre: ['Sci-Fi', 'Drama'],
    synopsis: 'An astronaut wakes up on a spaceship with no memory of how he got there or his mission to save humanity.',
    posterUrl: 'https://picsum.photos/seed/hailmary/400/600',
    director: 'Phil Lord, Christopher Miller',
    cast: ['Ryan Gosling', 'Sandra Hüller']
  },
  {
    id: '5',
    title: 'The Batman Part II',
    releaseDate: '2026-10-02',
    genre: ['Action', 'Crime', 'Drama'],
    synopsis: 'Bruce Wayne continues his journey as the Dark Knight in a Gotham City still reeling from the Riddler\'s attack.',
    posterUrl: 'https://picsum.photos/seed/batman2/400/600',
    director: 'Matt Reeves',
    cast: ['Robert Pattinson', 'Zoë Kravitz', 'Jeffrey Wright']
  },
  {
    id: '6',
    title: 'Star Wars: New Jedi Order',
    releaseDate: '2026-05-22',
    genre: ['Sci-Fi', 'Adventure'],
    synopsis: 'Rey Skywalker attempts to rebuild the Jedi Order fifteen years after the events of The Rise of Skywalker.',
    posterUrl: 'https://picsum.photos/seed/starwars2026/400/600',
    director: 'Sharmeen Obaid-Chinoy',
    cast: ['Daisy Ridley']
  },
  {
    id: '7',
    title: 'Moana 2',
    releaseDate: '2026-11-25',
    genre: ['Animation', 'Adventure', 'Musical'],
    synopsis: 'Moana sets sail on a new voyage to find a lost island and unite the people of the ocean.',
    posterUrl: 'https://picsum.photos/seed/moana2/400/600',
    director: 'David G. Derrick Jr.',
    cast: ['Auli\'i Cravalho', 'Dwayne Johnson']
  },
  {
    id: '8',
    title: 'Spider-Man 4',
    releaseDate: '2026-07-24',
    genre: ['Action', 'Adventure', 'Sci-Fi'],
    synopsis: 'Peter Parker navigates a new chapter of his life as Spider-Man in the aftermath of No Way Home.',
    posterUrl: 'https://picsum.photos/seed/spiderman4/400/600',
    director: 'Destin Daniel Cretton',
    cast: ['Tom Holland', 'Zendaya']
  }
];
