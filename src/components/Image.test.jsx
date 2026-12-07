import { render, screen } from '@testing-library/react';
import Image from './Image';

const TEAM_PHOTO = '/images/team/members/Amit Deshwar.jpg';

describe('Image', () => {
  test('serves AVIF and WebP variants from the manifest, URI-encoding spaces in filenames', () => {
    const { container } = render(<Image src={TEAM_PHOTO} alt="Amit" />);

    const avif = container.querySelector('source[type="image/avif"]');
    const webp = container.querySelector('source[type="image/webp"]');
    expect(avif).toBeInTheDocument();
    expect(webp).toBeInTheDocument();

    // A raw space inside a srcset URL is a syntax error that makes browsers
    // drop the candidate, so every URL must be encoded.
    for (const srcset of [avif.getAttribute('srcset'), webp.getAttribute('srcset')]) {
      expect(srcset).toContain('Amit%20Deshwar-');
      for (const candidate of srcset.split(', ')) {
        expect(candidate).toMatch(/^\S+ \d+w$/);
      }
    }
  });

  test('uses the smallest generated variant as the <img> fallback, not the full-size original', () => {
    render(<Image src={TEAM_PHOTO} alt="Amit" />);
    const img = screen.getByAltText('Amit');
    expect(img.getAttribute('src')).toMatch(/^\/images\/team\/members\/Amit%20Deshwar-\d+w\.jpg$/);
  });

  test('falls back to a plain <img> for images with no generated variants', () => {
    const { container } = render(<Image src="/images/does-not-exist.png" alt="Missing" />);
    expect(container.querySelector('picture')).not.toBeInTheDocument();
    expect(screen.getByAltText('Missing')).toHaveAttribute('src', '/images/does-not-exist.png');
  });

  test('loads priority images eagerly and everything else lazily', () => {
    render(
      <>
        <Image src={TEAM_PHOTO} alt="Hero" priority />
        <Image src={TEAM_PHOTO} alt="Below the fold" />
      </>,
    );
    expect(screen.getByAltText('Hero')).toHaveAttribute('loading', 'eager');
    expect(screen.getByAltText('Below the fold')).toHaveAttribute('loading', 'lazy');
  });
});
