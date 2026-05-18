export type User = {
  id: number;
  name: string;
  image: string;
  activeBorder?: boolean;
};

export const FRIENDS_INVESTED_DATA: User[] = [
  {
    id: 1,
    name: 'Jin Park',
    image:
      'https://htmediagroup.vn/wp-content/uploads/2022/11/Anh-giam-doc-nam-01-min.jpg',
    activeBorder: true,
  },
  {
    id: 2,
    name: 'John Doe',
    image:
      'https://htmediagroup.vn/wp-content/uploads/2022/11/Anh-giam-doc-nam-01-min.jpg',
    activeBorder: false,
  },
  {
    id: 3,
    name: 'Jane Doe',
    image:
      'https://htmediagroup.vn/wp-content/uploads/2022/11/Anh-giam-doc-nam-01-min.jpg',
    activeBorder: false,
  },
  {
    id: 4,
    name: 'Jane Doe',
    image:
      'https://htmediagroup.vn/wp-content/uploads/2022/11/Anh-giam-doc-nam-01-min.jpg',
    activeBorder: true,
  },
  {
    id: 5,
    name: 'Jane Doe',
    image:
      'https://htmediagroup.vn/wp-content/uploads/2022/11/Anh-giam-doc-nam-01-min.jpg',
    activeBorder: false,
  }
];
