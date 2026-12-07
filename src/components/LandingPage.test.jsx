import { render, screen } from '@testing-library/react';
import LandingPage from './LandingPage';
import { coreTeam, advisors } from '../data/teamMembers';

// jsdom has no IntersectionObserver; the scroll animations only need the
// constructor and its methods to exist.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

beforeAll(() => {
  vi.stubGlobal('IntersectionObserver', IntersectionObserverStub);
});

afterAll(() => {
  vi.unstubAllGlobals();
});

describe('LandingPage', () => {
  test('renders every section the navbar links to', () => {
    const { container } = render(<LandingPage contentReady />);
    for (const id of ['main', 'therapeutics', 'team', 'advisors', 'media', 'contact']) {
      expect(container.querySelector(`section#${id}`)).toBeInTheDocument();
    }
  });

  test('renders a card for every core team member and advisor', () => {
    render(<LandingPage contentReady />);
    for (const member of [...coreTeam, ...advisors]) {
      expect(screen.getByRole('article', { name: `Team member: ${member.name}` })).toBeInTheDocument();
    }
  });

  test('contact button opens an email to the founders', () => {
    render(<LandingPage contentReady />);
    const contactLinks = screen.getAllByRole('link', { name: /contact us/i });
    expect(contactLinks.some((link) => link.getAttribute('href') === 'mailto:founders@kernalabs.ai')).toBe(true);
  });
});
