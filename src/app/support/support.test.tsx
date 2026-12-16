import { render, screen } from '@testing-library/react';

jest.mock('next/link', () => ({ __esModule: true, default: ({ children, ...props }: any) => <a {...props}>{children}</a> }));
jest.mock('@/components/site/SiteNav', () => ({ __esModule: true, default: () => <div data-testid="site-nav" /> }));
jest.mock('@/components/site/SiteFooter', () => ({ __esModule: true, default: () => <div data-testid="site-footer" /> }));
jest.mock('@/components/site/useBodyScroll', () => ({ useBodyScroll: jest.fn() }));

import SupportPage from './page';

describe('SupportPage', () => {
  it('renders without crashing', () => {
    render(<SupportPage />);
    expect(document.body).toBeTruthy();
  });

  it('explains the live support system', () => {
    render(<SupportPage />);
    expect(screen.getByText(/run live support/i)).toBeInTheDocument();
    expect(screen.getByText(/see the person behind the message/i)).toBeInTheDocument();
    expect(screen.getAllByText(/live visitor drafts/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/unread conversation/i).length).toBeGreaterThan(0);
  });

  it('explains offline auto-replies when no agent is online', () => {
    render(<SupportPage />);
    expect(screen.getAllByText(/offline auto-reply/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/when no support agent is online/i)).toBeInTheDocument();
  });

  it('explains mobile support, notifications, and PWA installation', () => {
    render(<SupportPage />);
    expect(screen.getByText(/answer visitors from your phone or your desk/i)).toBeInTheDocument();
    expect(screen.getByText(/mobile compatible workspace/i)).toBeInTheDocument();
    expect(screen.getByText(/visitor notifications/i)).toBeInTheDocument();
    expect(screen.getByText(/install as a pwa/i)).toBeInTheDocument();
    expect(screen.getAllByText(/add chatr to your home screen/i).length).toBeGreaterThan(0);
  });

  it('explains the native macOS app and notification features', () => {
    render(<SupportPage />);
    expect(screen.getByText(/we can build a macos app around your support desk/i)).toBeInTheDocument();
    expect(screen.getByText(/native notifications for messages and new live visitors/i)).toBeInTheDocument();
    expect(screen.getAllByText(/new live visitor/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/discuss a macos app/i).closest('a')).toHaveAttribute('href', '/contact');
  });

  it('shows the draft bubble preview', () => {
    render(<SupportPage />);
    expect(screen.getByText('Draft')).toBeInTheDocument();
  });

  it('does not link visitors to the internal live support app', () => {
    render(<SupportPage />);
    expect(screen.queryByText(/Open Live Visitors/i)).toBeNull();
    expect(document.querySelector('a[href*="/app/admin"]')).toBeNull();
  });
});
