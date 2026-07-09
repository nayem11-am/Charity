import Image from 'next/image';
import Container from '@/components/layout/Container';
import StoryCard from '@/components/cards/StoryCard';
import { stories } from '@/data/stories';
import { generatePageMetadata } from '@/lib/metadata';

export const metadata = generatePageMetadata({
  title: 'Success Stories',
  description:
    'Read inspiring stories of children whose lives have been transformed by Hope Foundation and its generous supporters.',
  path: '/stories',
});

export default function StoriesPage() {
  const featuredStory = stories[0];

  return (
    <>
      <section className="work-hero stories-hero section" aria-label="Stories hero">
        <Container className="work-hero__inner">
          <div className="work-hero__copy">
            <div className="work-hero__label">Stories of Hope</div>
            <h1 className="work-hero__title">
              Real Stories,
              <br />
              Real Change
            </h1>
            <p className="work-hero__sub">
              These are the moments where charity reaches a household at exactly the right time.
            </p>
          </div>

          <div className="work-hero__frame">
            <Image
              src="/images/impact.webp"
              alt="Community members sharing smiles during a family support gathering"
              fill
              priority
              className="work-hero__img"
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={85}
            />
          </div>
        </Container>
      </section>

      <section className="work-mission stories-mission section">
        <Container>
          <div className="work-mission__inner">
            <div className="work-mission__accent" aria-hidden="true" />
            <div className="work-mission__text">
              <h2 className="work-mission__title">A quiet way to show what charity can do.</h2>
              <p className="work-mission__body">
                Each story opens into a fuller page, shaped with the same structure as our program
                pages. We keep the design simple so the story, the image, and the message stay at the
                centre.
              </p>
              <p className="work-mission__body work-mission__body--highlight">
                Start with the featured story below, then explore the rest of the archive one by one.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="stories-grid" style={{ marginBottom: '2rem' }}>
            <StoryCard story={featuredStory} />
            {stories.slice(1).map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
