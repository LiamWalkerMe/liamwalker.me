export type SportsMediaArticle = {
  slug: string
  title: string
  author: string
  category: string
  description: string
  date: string
  readingTime: string
  paragraphs: string[]
}

export const sportsMediaAuthors = [
  { slug: 'liam-walker', name: 'Liam Walker', imageSrc: '/assets/SportsMedia/Liam.png' },
  { slug: 'ella-economos', name: 'Ella Economos', imageSrc: '/assets/SportsMedia/Ella.jpeg' },
]

export const sportsMediaArticles: SportsMediaArticle[] = [
  {
    slug: 'wrestling-topic-1-liam-walker',
    title: 'Title for Topic Number 1',
    author: 'Liam Walker',
    category: 'Wrestling',
    description: 'Description for the topic number 1 with a lot of words so it fills this section',
    date: 'December 10th, 2026',
    readingTime: '6 minute read',
    paragraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc eget iaculis nulla, vitae sollicitudin elit. Vestibulum tristique laoreet pellentesque. Duis molestie odio ut nunc commodo, eget convallis metus interdum. Morbi egestas, odio tincidunt porttitor volutpat, urna odio cursus lectus, eu volutpat odio erat sit amet mauris. Duis bibendum facilisis magna a ullamcorper. Duis maximus felis velit, sed tincidunt tellus pretium eget. Aenean rutrum auctor tellus sit amet condimentum. Donec in aliquet eros, eu lacinia eros. Integer sodales, ligula id faucibus varius, lectus dolor ullamcorper lacus, nec eleifend lorem purus dignissim lectus. Integer rhoncus sed velit nec rutrum.',
      'Maecenas ut turpis elit. Cras nec lectus lectus. Mauris ut suscipit nunc, eget tempor libero. Curabitur dignissim in nunc at volutpat. Nam fringilla mi non orci bibendum, quis ornare sapien vulputate. Proin ac massa nisi. Cras sit amet ipsum fermentum massa egestas dapibus. Vivamus quis euismod augue. Mauris mattis mauris eleifend, semper massa at, elementum turpis. Nullam sollicitudin nunc a massa auctor, a egestas diam faucibus. Aliquam ultricies enim sit amet libero gravida, a consectetur leo mollis. Aenean non dui lorem. Sed eget lectus quis metus fermentum molestie.',
      'Sed volutpat orci quis scelerisque ultrices. Suspendisse potenti. Cras lectus magna, pharetra congue mauris et, dictum vestibulum purus. Maecenas rutrum risus est, ut rhoncus metus lobortis at. Integer id efficitur orci. Sed congue, mauris eget molestie ultrices, ligula lectus lobortis purus, non efficitur urna elit sit amet tellus. Integer iaculis luctus orci, quis ullamcorper arcu efficitur ac. Morbi at pellentesque mauris. Suspendisse laoreet mattis auctor. Proin malesuada diam quis elementum efficitur. Ut at eros magna. Quisque consectetur pulvinar augue id dictum. Praesent vulputate ultricies nisl, id volutpat massa accumsan imperdiet.',
      'Cras aliquet efficitur magna vel varius. Donec ac facilisis nisi. Donec pharetra ut nibh fermentum fringilla. Nunc tempor a enim in mollis. Praesent vehicula, mauris sed fringilla volutpat, velit nibh congue purus, ac rhoncus diam ligula at ipsum. Vestibulum odio arcu, egestas accumsan tristique sit amet, imperdiet quis ex. Interdum et malesuada fames ac ante ipsum primis in faucibus. In bibendum in tortor quis finibus. Sed ut suscipit est. Integer viverra pellentesque tristique. Nam a laoreet ligula. Sed lacinia dui non ex varius, et suscipit ipsum accumsan. Ut nec blandit leo, non mattis justo.',
      'Nunc scelerisque nibh purus, at aliquet eros vulputate ut. Etiam bibendum quam at varius pretium. Etiam leo ipsum, interdum ultricies lacus sit amet, fermentum iaculis eros. Vestibulum finibus cursus erat quis lacinia. Etiam viverra magna in tellus vestibulum, sit amet malesuada nulla cursus. Duis sapien nisl, lobortis in turpis nec, ornare viverra nibh. Vestibulum non facilisis arcu, ut posuere eros. Suspendisse in faucibus turpis. Vestibulum lorem metus, consequat eu commodo et, finibus interdum purus. Aliquam erat volutpat. Nulla vulputate mauris dolor, quis aliquam nisl auctor ut. Ut ornare dapibus dui, eu consectetur nibh pellentesque quis. Praesent vulputate mi vel lorem sodales euismod sed non urna. Nullam vel elementum dolor.',
    ],
  },
  {
    slug: 'wrestling-topic-2-liam-walker',
    title: 'Title for Topic Number 2',
    author: 'Liam Walker',
    category: 'Wrestling',
    description: 'Placeholder summary for Liam Walker’s second article in the Sports and Media wrestling series.',
    date: 'December 10th, 2026',
    readingTime: '6 minute read',
    paragraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc eget iaculis nulla, vitae sollicitudin elit. Vestibulum tristique laoreet pellentesque. Duis molestie odio ut nunc commodo, eget convallis metus interdum. Morbi egestas, odio tincidunt porttitor volutpat, urna odio cursus lectus, eu volutpat odio erat sit amet mauris. Duis bibendum facilisis magna a ullamcorper. Duis maximus felis velit, sed tincidunt tellus pretium eget. Aenean rutrum auctor tellus sit amet condimentum. Donec in aliquet eros, eu lacinia eros. Integer sodales, ligula id faucibus varius, lectus dolor ullamcorper lacus, nec eleifend lorem purus dignissim lectus. Integer rhoncus sed velit nec rutrum.',
      'Maecenas ut turpis elit. Cras nec lectus lectus. Mauris ut suscipit nunc, eget tempor libero. Curabitur dignissim in nunc at volutpat. Nam fringilla mi non orci bibendum, quis ornare sapien vulputate. Proin ac massa nisi. Cras sit amet ipsum fermentum massa egestas dapibus. Vivamus quis euismod augue. Mauris mattis mauris eleifend, semper massa at, elementum turpis. Nullam sollicitudin nunc a massa auctor, a egestas diam faucibus. Aliquam ultricies enim sit amet libero gravida, a consectetur leo mollis. Aenean non dui lorem. Sed eget lectus quis metus fermentum molestie.',
      'Sed volutpat orci quis scelerisque ultrices. Suspendisse potenti. Cras lectus magna, pharetra congue mauris et, dictum vestibulum purus. Maecenas rutrum risus est, ut rhoncus metus lobortis at. Integer id efficitur orci. Sed congue, mauris eget molestie ultrices, ligula lectus lobortis purus, non efficitur urna elit sit amet tellus. Integer iaculis luctus orci, quis ullamcorper arcu efficitur ac. Morbi at pellentesque mauris. Suspendisse laoreet mattis auctor. Proin malesuada diam quis elementum efficitur. Ut at eros magna. Quisque consectetur pulvinar augue id dictum. Praesent vulputate ultricies nisl, id volutpat massa accumsan imperdiet.',
      'Cras aliquet efficitur magna vel varius. Donec ac facilisis nisi. Donec pharetra ut nibh fermentum fringilla. Nunc tempor a enim in mollis. Praesent vehicula, mauris sed fringilla volutpat, velit nibh congue purus, ac rhoncus diam ligula at ipsum. Vestibulum odio arcu, egestas accumsan tristique sit amet, imperdiet quis ex. Interdum et malesuada fames ac ante ipsum primis in faucibus. In bibendum in tortor quis finibus. Sed ut suscipit est. Integer viverra pellentesque tristique. Nam a laoreet ligula. Sed lacinia dui non ex varius, et suscipit ipsum accumsan. Ut nec blandit leo, non mattis justo.',
      'Nunc scelerisque nibh purus, at aliquet eros vulputate ut. Etiam bibendum quam at varius pretium. Etiam leo ipsum, interdum ultricies lacus sit amet, fermentum iaculis eros. Vestibulum finibus cursus erat quis lacinia. Etiam viverra magna in tellus vestibulum, sit amet malesuada nulla cursus. Duis sapien nisl, lobortis in turpis nec, ornare viverra nibh. Vestibulum non facilisis arcu, ut posuere eros. Suspendisse in faucibus turpis. Vestibulum lorem metus, consequat eu commodo et, finibus interdum purus. Aliquam erat volutpat. Nulla vulputate mauris dolor, quis aliquam nisl auctor ut. Ut ornare dapibus dui, eu consectetur nibh pellentesque quis. Praesent vulputate mi vel lorem sodales euismod sed non urna. Nullam vel elementum dolor.',
    ],
  },
  {
    slug: 'wrestling-topic-1-ella-economos',
    title: 'Title for Topic Number 1',
    author: 'Ella Economos',
    category: 'Wrestling',
    description: 'Placeholder summary for Ella Economos’s first wrestling article for the Sports and Media project.',
    date: 'December 10th, 2026',
    readingTime: '6 minute read',
    paragraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc eget iaculis nulla, vitae sollicitudin elit. Vestibulum tristique laoreet pellentesque. Duis molestie odio ut nunc commodo, eget convallis metus interdum. Morbi egestas, odio tincidunt porttitor volutpat, urna odio cursus lectus, eu volutpat odio erat sit amet mauris. Duis bibendum facilisis magna a ullamcorper. Duis maximus felis velit, sed tincidunt tellus pretium eget. Aenean rutrum auctor tellus sit amet condimentum. Donec in aliquet eros, eu lacinia eros. Integer sodales, ligula id faucibus varius, lectus dolor ullamcorper lacus, nec eleifend lorem purus dignissim lectus. Integer rhoncus sed velit nec rutrum.',
      'Maecenas ut turpis elit. Cras nec lectus lectus. Mauris ut suscipit nunc, eget tempor libero. Curabitur dignissim in nunc at volutpat. Nam fringilla mi non orci bibendum, quis ornare sapien vulputate. Proin ac massa nisi. Cras sit amet ipsum fermentum massa egestas dapibus. Vivamus quis euismod augue. Mauris mattis mauris eleifend, semper massa at, elementum turpis. Nullam sollicitudin nunc a massa auctor, a egestas diam faucibus. Aliquam ultricies enim sit amet libero gravida, a consectetur leo mollis. Aenean non dui lorem. Sed eget lectus quis metus fermentum molestie.',
      'Sed volutpat orci quis scelerisque ultrices. Suspendisse potenti. Cras lectus magna, pharetra congue mauris et, dictum vestibulum purus. Maecenas rutrum risus est, ut rhoncus metus lobortis at. Integer id efficitur orci. Sed congue, mauris eget molestie ultrices, ligula lectus lobortis purus, non efficitur urna elit sit amet tellus. Integer iaculis luctus orci, quis ullamcorper arcu efficitur ac. Morbi at pellentesque mauris. Suspendisse laoreet mattis auctor. Proin malesuada diam quis elementum efficitur. Ut at eros magna. Quisque consectetur pulvinar augue id dictum. Praesent vulputate ultricies nisl, id volutpat massa accumsan imperdiet.',
      'Cras aliquet efficitur magna vel varius. Donec ac facilisis nisi. Donec pharetra ut nibh fermentum fringilla. Nunc tempor a enim in mollis. Praesent vehicula, mauris sed fringilla volutpat, velit nibh congue purus, ac rhoncus diam ligula at ipsum. Vestibulum odio arcu, egestas accumsan tristique sit amet, imperdiet quis ex. Interdum et malesuada fames ac ante ipsum primis in faucibus. In bibendum in tortor quis finibus. Sed ut suscipit est. Integer viverra pellentesque tristique. Nam a laoreet ligula. Sed lacinia dui non ex varius, et suscipit ipsum accumsan. Ut nec blandit leo, non mattis justo.',
      'Nunc scelerisque nibh purus, at aliquet eros vulputate ut. Etiam bibendum quam at varius pretium. Etiam leo ipsum, interdum ultricies lacus sit amet, fermentum iaculis eros. Vestibulum finibus cursus erat quis lacinia. Etiam viverra magna in tellus vestibulum, sit amet malesuada nulla cursus. Duis sapien nisl, lobortis in turpis nec, ornare viverra nibh. Vestibulum non facilisis arcu, ut posuere eros. Suspendisse in faucibus turpis. Vestibulum lorem metus, consequat eu commodo et, finibus interdum purus. Aliquam erat volutpat. Nulla vulputate mauris dolor, quis aliquam nisl auctor ut. Ut ornare dapibus dui, eu consectetur nibh pellentesque quis. Praesent vulputate mi vel lorem sodales euismod sed non urna. Nullam vel elementum dolor.',
    ],
  },
  {
    slug: 'wrestling-topic-2-ella-economos',
    title: 'Title for Topic Number 2',
    author: 'Ella Economos',
    category: 'Wrestling',
    description: 'Placeholder summary for Ella Economos’s second wrestling article in the Sports and Media series.',
    date: 'December 10th, 2026',
    readingTime: '6 minute read',
    paragraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc eget iaculis nulla, vitae sollicitudin elit. Vestibulum tristique laoreet pellentesque. Duis molestie odio ut nunc commodo, eget convallis metus interdum. Morbi egestas, odio tincidunt porttitor volutpat, urna odio cursus lectus, eu volutpat odio erat sit amet mauris. Duis bibendum facilisis magna a ullamcorper. Duis maximus felis velit, sed tincidunt tellus pretium eget. Aenean rutrum auctor tellus sit amet condimentum. Donec in aliquet eros, eu lacinia eros. Integer sodales, ligula id faucibus varius, lectus dolor ullamcorper lacus, nec eleifend lorem purus dignissim lectus. Integer rhoncus sed velit nec rutrum.',
      'Maecenas ut turpis elit. Cras nec lectus lectus. Mauris ut suscipit nunc, eget tempor libero. Curabitur dignissim in nunc at volutpat. Nam fringilla mi non orci bibendum, quis ornare sapien vulputate. Proin ac massa nisi. Cras sit amet ipsum fermentum massa egestas dapibus. Vivamus quis euismod augue. Mauris mattis mauris eleifend, semper massa at, elementum turpis. Nullam sollicitudin nunc a massa auctor, a egestas diam faucibus. Aliquam ultricies enim sit amet libero gravida, a consectetur leo mollis. Aenean non dui lorem. Sed eget lectus quis metus fermentum molestie.',
      'Sed volutpat orci quis scelerisque ultrices. Suspendisse potenti. Cras lectus magna, pharetra congue mauris et, dictum vestibulum purus. Maecenas rutrum risus est, ut rhoncus metus lobortis at. Integer id efficitur orci. Sed congue, mauris eget molestie ultrices, ligula lectus lobortis purus, non efficitur urna elit sit amet tellus. Integer iaculis luctus orci, quis ullamcorper arcu efficitur ac. Morbi at pellentesque mauris. Suspendisse laoreet mattis auctor. Proin malesuada diam quis elementum efficitur. Ut at eros magna. Quisque consectetur pulvinar augue id dictum. Praesent vulputate ultricies nisl, id volutpat massa accumsan imperdiet.',
      'Cras aliquet efficitur magna vel varius. Donec ac facilisis nisi. Donec pharetra ut nibh fermentum fringilla. Nunc tempor a enim in mollis. Praesent vehicula, mauris sed fringilla volutpat, velit nibh congue purus, ac rhoncus diam ligula at ipsum. Vestibulum odio arcu, egestas accumsan tristique sit amet, imperdiet quis ex. Interdum et malesuada fames ac ante ipsum primis in faucibus. In bibendum in tortor quis finibus. Sed ut suscipit est. Integer viverra pellentesque tristique. Nam a laoreet ligula. Sed lacinia dui non ex varius, et suscipit ipsum accumsan. Ut nec blandit leo, non mattis justo.',
      'Nunc scelerisque nibh purus, at aliquet eros vulputate ut. Etiam bibendum quam at varius pretium. Etiam leo ipsum, interdum ultricies lacus sit amet, fermentum iaculis eros. Vestibulum finibus cursus erat quis lacinia. Etiam viverra magna in tellus vestibulum, sit amet malesuada nulla cursus. Duis sapien nisl, lobortis in turpis nec, ornare viverra nibh. Vestibulum non facilisis arcu, ut posuere eros. Suspendisse in faucibus turpis. Vestibulum lorem metus, consequat eu commodo et, finibus interdum purus. Aliquam erat volutpat. Nulla vulputate mauris dolor, quis aliquam nisl auctor ut. Ut ornare dapibus dui, eu consectetur nibh pellentesque quis. Praesent vulputate mi vel lorem sodales euismod sed non urna. Nullam vel elementum dolor.',
    ],
  },
]
