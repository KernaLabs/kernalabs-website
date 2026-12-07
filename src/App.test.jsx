import { act, render, screen } from '@testing-library/react';
import App from './App';

// Stub the heavy children so these tests cover App's own job: mounting the
// navbar and the lazily loaded landing page, and retiring the loading screen.
vi.mock('./components/LandingPage', () => ({
  default: () => <div data-testid="landing-page">Landing Page</div>,
}));

vi.mock('./components/Navbar', () => ({
  default: () => <nav data-testid="navbar">Navbar</nav>,
}));

describe('App', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  test('renders the navbar and the lazily loaded landing page', async () => {
    render(<App />);
    expect(screen.getByTestId('navbar')).toBeInTheDocument();
    // LandingPage is loaded with React.lazy, so it appears after Suspense resolves.
    expect(await screen.findByTestId('landing-page')).toBeInTheDocument();
  });

  test('shows the loading screen, then removes it after the minimum load time', () => {
    vi.useFakeTimers();
    render(<App />);
    expect(screen.getByText('Loading')).toBeInTheDocument();

    // App hides the loading screen after a 400 ms minimum load time...
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(screen.getByText('Loading')).toBeInTheDocument();

    // ...and LoadingScreen unmounts after its 150 ms fade-out delay. The two
    // steps are separate because that delay is only scheduled once React has
    // re-rendered with isLoading=false.
    act(() => {
      vi.advanceTimersByTime(150);
    });
    expect(screen.queryByText('Loading')).not.toBeInTheDocument();
  });
});
