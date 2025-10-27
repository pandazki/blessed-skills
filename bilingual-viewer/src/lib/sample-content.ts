import type { BilingualContent } from './types';

export const sampleContent: BilingualContent = {
  title: {
    primary: 'The Future of Artificial Intelligence',
    secondary: '人工智能的未来',
  },
  metadata: {
    primaryLanguage: 'English',
    secondaryLanguage: '中文',
  },
  paragraphs: [
    {
      id: 'p1',
      primary:
        'Artificial intelligence has evolved from a theoretical concept to a transformative technology that touches nearly every aspect of modern life. From healthcare diagnostics to autonomous vehicles, AI systems are reshaping how we approach complex problems.',
      secondary:
        '人工智能已经从一个理论概念演变成一项变革性技术，几乎触及现代生活的每一个方面。从医疗诊断到自动驾驶汽车，人工智能系统正在重塑我们处理复杂问题的方式。',
    },
    {
      id: 'p2',
      primary:
        'Machine learning, a subset of AI, has proven particularly powerful. By analyzing vast amounts of data, these systems can identify patterns and make predictions that would be impossible for humans to detect manually. This capability has revolutionized fields ranging from financial forecasting to climate modeling.',
      secondary:
        '机器学习作为人工智能的一个子集，已经被证明尤其强大。通过分析大量数据，这些系统可以识别模式并做出人类手动检测无法实现的预测。这种能力已经彻底改变了从金融预测到气候建模等多个领域。',
    },
    {
      id: 'p3',
      primary:
        'However, the rapid advancement of AI also raises important ethical questions. Issues of privacy, bias in algorithmic decision-making, and the potential displacement of human workers require careful consideration. As we continue to develop more sophisticated AI systems, we must ensure that these technologies serve humanity\'s best interests.',
      secondary:
        '然而，人工智能的快速发展也引发了重要的伦理问题。隐私问题、算法决策中的偏见，以及人类工作者可能被取代的问题都需要仔细考虑。随着我们继续开发更复杂的人工智能系统，我们必须确保这些技术服务于人类的最佳利益。',
    },
    {
      id: 'p4',
      primary:
        'The next decade will likely see AI systems becoming even more integrated into our daily lives. From personalized education to predictive healthcare, the possibilities are boundless. The key challenge will be harnessing this potential while maintaining human agency and values at the center of technological progress.',
      secondary:
        '未来十年，人工智能系统很可能会更加融入我们的日常生活。从个性化教育到预测性医疗保健，可能性是无限的。关键挑战将是在利用这种潜力的同时，将人类的主动性和价值观置于技术进步的中心。',
    },
  ],
  insights: [
    {
      type: 'observation',
      content: 'The opening paragraph establishes AI\'s broad impact across multiple domains, creating a foundation for the discussion.',
      paragraphRange: { start: 'p1' },
    },
    {
      type: 'analysis',
      content: 'The first two paragraphs work together to introduce the topic and then narrow the focus to machine learning, demonstrating a clear organizational strategy from general to specific.',
      paragraphRange: { start: 'p1', end: 'p2' },
    },
    {
      type: 'observation',
      content: 'Uses concrete examples (healthcare, autonomous vehicles, financial forecasting) to illustrate transformation, making abstract concepts tangible.',
      paragraphRange: { start: 'p1', end: 'p2' },
    },
    {
      type: 'analysis',
      content: 'Emphasizes the scale advantage: processing "vast amounts of data" that humans cannot handle. This positions AI not as a replacement but as an augmentation tool.',
      paragraphRange: { start: 'p2' },
    },
    {
      type: 'suggestion',
      content: 'Consider adding specific metrics or case studies to strengthen the claims about revolution in these fields.',
      paragraphRange: { start: 'p2' },
    },
    {
      type: 'observation',
      content: 'Paragraph 3 shifts tone from opportunities to challenges, providing balanced perspective. This rhetorical move prevents the article from appearing too promotional.',
      paragraphRange: { start: 'p3' },
    },
    {
      type: 'analysis',
      content: 'Lists three specific challenges: privacy, bias, and job displacement. Each represents a different stakeholder concern (individuals, marginalized groups, and workers).',
      paragraphRange: { start: 'p3' },
    },
    {
      type: 'question',
      content: 'What specific mechanisms or frameworks are being proposed to ensure AI serves humanity\'s best interests? The article raises the concern but doesn\'t explore solutions.',
      paragraphRange: { start: 'p3' },
    },
    {
      type: 'observation',
      content: 'The final paragraph concludes with forward-looking perspective, balancing optimism with pragmatism.',
      paragraphRange: { start: 'p4' },
    },
    {
      type: 'analysis',
      content: 'The phrase "human agency and values at the center" serves as a thematic anchor, connecting back to earlier ethical concerns while projecting forward. This creates structural coherence.',
      paragraphRange: { start: 'p3', end: 'p4' },
    },
    {
      type: 'suggestion',
      content: 'Strong conclusion that synthesizes the article\'s dual themes of opportunity and responsibility. The hopeful yet cautious tone leaves readers with a balanced perspective.',
      paragraphRange: { start: 'p4' },
    },
  ],
  summary: {
    primary:
      'This article explores the transformative impact of artificial intelligence on modern society, highlighting both its revolutionary potential and the ethical challenges it presents. The author emphasizes the need for responsible development that prioritizes human values.',
    secondary:
      '本文探讨了人工智能对现代社会的变革性影响，强调了其革命性潜力和所带来的伦理挑战。作者强调需要负责任的发展，优先考虑人类价值观。',
  },
  globalAnalysis: [
    {
      title: 'Structural Analysis',
      content:
        'The article follows a classic structure: introduction → capabilities → concerns → future outlook. This progression helps readers understand both opportunities and challenges while maintaining logical flow.',
    },
    {
      title: 'Rhetorical Strategy',
      content:
        'The writing maintains an objective, informative tone while acknowledging complexity. The author avoids both excessive optimism and fear-mongering, instead presenting a balanced view that respects reader intelligence.',
    },
    {
      title: 'Thematic Coherence',
      content:
        'Three central themes emerge: technological transformation, ethical responsibility, and human-centered design. These themes are consistently interwoven throughout the text, creating a unified message about AI development.',
    },
  ],
};
