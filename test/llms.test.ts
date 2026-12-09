import { describe, it, expect } from 'vitest';
import { llmsTxt, llmsFullTxt } from '../src/lib/llms';

const data = {
  site: 'https://omeryasironal.com',
  projects: [
    {
      slug: 'akis',
      title: 'AKIS',
      tagline: 'Multi-agent platform.',
      category: 'AI-Agents',
      stack: ['TypeScript'],
      status: 'Live',
      problem: 'P',
      whatIDid: 'W',
      highlights: ['H'],
      links: {},
    },
  ],
  writing: [
    { title: 'RxDart', url: 'https://medium.com/x', source: 'Medium', date: '2025-01-02', lang: 'en' },
  ],
  publications: [{ title: 'Paper', venue: 'IEEE SIU 2025', year: 2025, url: 'https://x' }],
  posts: [
    {
      slug: 'writing-comes-home',
      title: 'Writing comes home',
      description: 'Native now.',
      date: '2026-07-01',
      lang: 'en',
      body: 'Full body text of the announcement.',
    },
  ],
  courses: [
    {
      slug: 'demo-course',
      title: 'Demo',
      description: 'CD',
      level: 'beginner',
      lang: 'en',
      lessons: [{ slug: '01-a', title: 'L1' }],
    },
  ],
  services: [
    {
      group: 'Ads & Digital Growth',
      path: '/en/services/ads-growth/#google-ads',
      name: 'Google Ads management',
      summary: 'Search campaigns.',
      items: ['Keyword research'],
      note: 'Ad spend is separate.',
    },
  ],
};

describe('llmsTxt', () => {
  const out = llmsTxt(data);
  it('starts with the H1 name and a blockquote summary', () => {
    expect(out.startsWith('# Ömer Yasir Önal')).toBe(true);
    expect(out).toMatch(/\n> /);
  });
  it('lists projects with absolute URLs and taglines', () => {
    expect(out).toContain('- [AKIS](https://omeryasironal.com/en/projects/akis/): Multi-agent platform.');
  });
  it('links writing to its external URL', () => {
    expect(out).toContain('[RxDart](https://medium.com/x)');
  });
  it('reserves a Courses section for Phase 2', () => {
    expect(out).toContain('## Courses');
  });
  it('references the CV PDFs', () => {
    expect(out).toContain('/cv/omer-yasir-onal-en.pdf');
  });
  it('lists the WhatsApp contact as a wa.me link', () => {
    expect(out).toMatch(/- WhatsApp: https:\/\/wa\.me\/\d+/);
  });
});

describe('llmsFullTxt', () => {
  const out = llmsFullTxt(data);
  it('inlines the full bio and per-project problem/what-I-did', () => {
    expect(out).toContain(data.projects[0].problem);
    expect(out).toContain('Ömer Yasir Önal is a Computer Engineer');
  });
});

describe('llmsTxt services section', () => {
  const out = llmsTxt(data);
  it('links to the services hub and lists each service with its group', () => {
    expect(out).toContain('https://omeryasironal.com/en/services/');
    expect(out).toContain(
      '- [Google Ads management](https://omeryasironal.com/en/services/ads-growth/#google-ads) (Ads & Digital Growth): Search campaigns.',
    );
    expect(out).not.toMatch(/TRY|\/packages\//);
  });
});

describe('llmsFullTxt services section', () => {
  const out = llmsFullTxt(data);
  it('inlines service scope and honest notes', () => {
    expect(out).toContain('Includes: Keyword research');
    expect(out).toContain('Note: Ad spend is separate.');
  });
});

describe('llmsTxt phase-2 content', () => {
  const out = llmsTxt(data);

  it('lists native posts with absolute internal URLs', () => {
    expect(out).toContain(
      '- [Writing comes home](https://omeryasironal.com/writing/writing-comes-home/): Native now. (2026-07-01, en)',
    );
  });

  it('lists courses when present', () => {
    expect(out).toContain(
      '- [Demo](https://omeryasironal.com/courses/demo-course/): CD (beginner, 1 lesson, en)',
    );
    expect(out).not.toContain('_Coming soon');
  });

  it('keeps the coming-soon line when no course is published', () => {
    expect(llmsTxt({ ...data, courses: [] })).toContain('_Coming soon');
  });

  it('references the feeds', () => {
    expect(out).toContain('https://omeryasironal.com/rss.xml');
    expect(out).toContain('https://omeryasironal.com/feed.json');
  });

  it('interleaves native and external writing newest-first', () => {
    const out = llmsTxt({
      ...data,
      writing: [
        {
          title: 'Newest external',
          url: 'https://medium.com/new',
          source: 'Medium',
          date: '2026-08-01',
          lang: 'en',
        },
        ...data.writing,
      ],
    });
    const newest = out.indexOf('Newest external');
    const native = out.indexOf('Writing comes home');
    const oldest = out.indexOf('RxDart');
    expect(newest).toBeGreaterThan(-1);
    expect(newest).toBeLessThan(native);
    expect(native).toBeLessThan(oldest);
  });
});

describe('llmsFullTxt phase-2 content', () => {
  const out = llmsFullTxt(data);

  it('inlines the full native post body', () => {
    expect(out).toContain('Full body text of the announcement.');
  });

  it('indexes course lessons with absolute URLs', () => {
    expect(out).toContain('- L1: https://omeryasironal.com/courses/demo-course/01-a/');
  });

  it('labels the external-links section distinctly from the merged llms.txt list', () => {
    expect(out).toContain('## External writing');
  });
});

describe('games section', () => {
  const games = [
    {
      title: 'Slip Arrows: Arrow Puzzle',
      url: 'https://omeryasironal.com/slip-arrows/',
      line: 'free arrow escape puzzle.',
      facts: ['Support: onalomer44@gmail.com'],
    },
  ];
  it('llms.txt lists games before projects with the product page URL', () => {
    const out = llmsTxt({ ...data, games });
    expect(out).toContain('## Games\n- [Slip Arrows: Arrow Puzzle](https://omeryasironal.com/slip-arrows/): free arrow escape puzzle.');
    expect(out.indexOf('## Games')).toBeLessThan(out.indexOf('## Projects'));
  });
  it('llms-full.txt inlines the facts block', () => {
    const out = llmsFullTxt({ ...data, games });
    expect(out).toContain('### Slip Arrows: Arrow Puzzle: facts | https://omeryasironal.com/slip-arrows/');
    expect(out).toContain('- Support: onalomer44@gmail.com');
  });
  it('omits the section when there are no games', () => {
    expect(llmsTxt(data)).not.toContain('## Games');
    expect(llmsFullTxt(data)).not.toContain('## Games');
  });
});
