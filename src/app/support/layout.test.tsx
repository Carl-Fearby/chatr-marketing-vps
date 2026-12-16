import { render } from '@testing-library/react';
import Layout, { metadata } from './layout';

describe('SupportLayout', () => {
  it('renders children', () => {
    const { getByText } = render(<Layout><span>support child</span></Layout>);
    expect(getByText('support child')).toBeInTheDocument();
  });

  it('sets support page metadata', () => {
    expect(metadata.title).toMatch(/support platform/i);
    expect(metadata.description).toMatch(/macOS/i);
  });
});
