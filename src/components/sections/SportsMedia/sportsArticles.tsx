import beckyThumbnail from '../../../public/assets/images/SportsMedia/Articles/BeckyThumbnail.jpeg';
import womenWrestling from '../../../public/assets/images/SportsMedia/Articles/WWEwomen.jpeg';
import womenWrestling2 from '../../../public/assets/images/SportsMedia/Articles/WWEwomen2.jpg';
import SportsArticle, { type SportsArticleContent } from './SportsArticle';
import { projectDataUrl, sportsAuthors } from './sportsMediaData';

const articles = [
  {
    postId: 'appearance-vs-ability',
    date: '2026-12-15',
    blocks: [
      {
        type: 'paragraph',
        text: 'After analyzing comments in 4 female WWE YouTube videos we found an interesting duality in comment types. Here are two comments on the same Kelani Jordan vs Sol Ruca match:',
      },
      {
        type: 'quote',
        text: '“Both women are basically new to the industry but already pick it up and show that they can go in the ring”.',
      },
      {
        type: 'quote',
        text: '“This two women are so gorgeous! Why don’t they just be a model!”',
      },
      {
        type: 'paragraph',
        text: 'These comments represent two types of thinking when comments watch these videos. Some focus on their performance while others focus on their appearance. These two types of comments are not equally as common however. Comments tagged as “performance” related were the top theme for women (31.7%) and men (39.6%). The five most-liked comments on the women’s video all praised the wrestling performance. The real difference comes in the amount of appearance related comments of women (7.8%) and men (.8%). 37 comments on women’s matches were sexualized compared to a single comment for men.',
      },
      {
        type: 'image',
        src: beckyThumbnail,
        alt: 'Becky Lynch holding a barbed-wire bat outside the ring in the NXT No Mercy match thumbnail.',
        sourceUrl: 'https://www.youtube.com/watch?v=URffVITZnAg',
      },
      {
        type: 'paragraph',
        text: 'The praise for women changes depending who is performing and their appearance. In the Beck Lynch vs. Tiffany Stratton match 8 “sexualized” tagged comments mention Tiffany and 2 mention Becky. Beck received comments such as “OLD” and “Aunties vs girls” instead. The young feminine appearing women receive the most sexualized comments.',
      },
      {
        type: 'paragraph',
        text: 'While most fans watch the match for the performance 1 in 13 comments demonstrate that some commenters are more concerned for the athletes bodies.',
      },
    ],
  },
  {
    postId: 'less-negativity-less-judgment',
    date: '2026-12-17',
    blocks: [
      {
        type: 'paragraph',
        text: "Men’s matches drew nearly three times the negativity (31.5% vs 11.8%) than women's comments did. Negativity is a part of the show and comments complain about wrestlers “arrogant smirk faces” or about booking to show their insider knowledge. However, less criticism doesn’t mean women are taken more seriously. Comments still compare women's matches against the men, even positively: “greater than many of the man matches” or talk down on them: “that little lady”.",
      },
      {
        type: 'paragraph',
        text: `It's not all terrible, our analysis revealed that the audience doesn’t reward the sexualized comments. Those comments averaged under 1 like, and all 21 harassment comments got 0. Comments regarding performance averaged 8. Three accounts were also responsible for 22% of the sexualized tagged comments. Some things to note about data collected was that the AI misclassified comments as “other” such as “huge thighs clappin 😂". We also did not collect replies so there could have been more comments that went un categorized.`,
      },
      {
        type: 'paragraph',
        text: 'The double standard that women face is in the kind of judgment they receive. The amount, while still important, does not explain the full story. Men are judged as athletes and women as bodies.',
      },
      { type: 'chart', sourceUrl: projectDataUrl },
    ],
  },
  {
    postId: 'strength-personas-and-gender-norms',
    date: '2026-12-14',
    blocks: [
      {
        type: 'paragraph',
        text: "When watching professional athletes perform, what does an audience direct their focus to? Maybe the athletes performance, personality, appearance, or something else. We looked through the comments on 6 Professional Wrestling videos, 4 female and 2 male. We categorized comments by which were positive, negative, neutral, or sexualized, to see how viewers really feel, when they're safe behind a screen.",
      },
      {
        type: 'paragraph',
        text: 'Confidence and toughness are described differently between the videos. A male wrestler may get comments about his strength, dominance, or competitiveness. A female wrestler exhibiting those same traits, will first be called hot, sexy, or too “man-like”. A common persona, “The Man”, is used to describe the person to beat, or the “top dog”. This was exclusively used to describe men until about 2018. In a sport meant to show off strength, viewers were still only concerned with how the women looked.',
      },
      {
        type: 'image',
        src: womenWrestling,
        alt: 'NXT promotional image for a 10-woman tag team match in Philadelphia.',
        sourceUrl:
          'https://www.sportskeeda.com/live/wwe-nxt-results-live-recap-and-grades-a-massive-debut-fallout-from-halloween-havoc-a-wwe-legend-returns-to-the-screen-and-more',
      },
      {
        type: 'paragraph',
        text: 'Pictured above are some examples of what women wear to compete at a high level. While the saying, “Sex sells” is true and has a positive effect for the industry, it has a negative effect on the women in the industry expected to comply with these gender expectations.',
      },
    ],
  },
  {
    postId: 'too-tough-to-be-ladylike',
    date: '2026-12-16',
    blocks: [
      {
        type: 'paragraph',
        text: 'Why are women often criticized for the same behavior that a man would be celebrated for? In rough sports such as boxing, rugby, and MMA, female athletes are told they need to compete aggressively, but still be traditionally beautiful and appeal to the audience. They must tackle, and choke and wrestle their competitors, but need to look feminine and respectable while doing it.',
      },
      {
        type: 'paragraph',
        text: "The double standard is that when women do compete this way, they are told they are acting emotionally, disrespectful or unladylike. It starts to associate masculinity with strength, and femininity with self control. Professional wrestling is an interesting case because aggression and competition are major entertainment points for their network, no matter the gender of the competitors. Unsportsmanlike behavior should always be criticized, it isn't fair for women to face more backlash than men, and have fans questioning her character rather than her abilities.",
      },
      {
        type: 'image',
        src: womenWrestling2,
        alt: 'Two women wrestle by the ropes in a WWE ring with a referee nearby.',
        sourceUrl:
          'https://www.diva-dirt.com/nxt-womens-division-shines-at-takeover-vengeance-day/#google_vignette',
      },
      {
        type: 'paragraph',
        text: 'Women competing in these rough sports like wrestling, have shown they can be feminine and aggressive at the same time. They should not have to minimize themselves, or their character and competitive nature just to appeal to the audience, because man would NEVER. The question should never be are women too aggressive for sports, but why is it unacceptable for women to be aggressive in sports?',
      },
    ],
  },
] as const satisfies readonly SportsArticleContent[];

export const sportsArticleRoutes = articles.map((article) => {
  const author = sportsAuthors.find(({ posts }) =>
    posts.some(({ id }) => id === article.postId)
  );
  const post = author?.posts.find(({ id }) => id === article.postId);

  if (!author || !post?.href) {
    throw new Error(
      'Missing author or route for Sports and Media article ' + article.postId
    );
  }

  return [
    post.href,
    {
      Page: () => (
        <SportsArticle author={author} post={post} article={article} />
      ),
      title: post.title + ' | Sports and Media',
    },
  ] as const;
});
