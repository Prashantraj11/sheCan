import React, { useState, useEffect } from 'react';

const inspirationalQuotes = [
  {
    quote: "Together, we can break down barriers and empower women to create a world where every woman has the opportunity to thrive and succeed.",
    author: "Reeta Mishra, Founder & President, She Can Foundation"
  },
  {
    quote: "The education of women is the best way to save the environment.",
    author: "E.O. Wilson"
  },
  {
    quote: "When women are empowered, they immensely contribute to the health, productivity, and income of their families and communities.",
    author: "Michelle Bachelet"
  },
  {
    quote: "Investing in women and girls is not just the right thing to do, it's the smart thing to do.",
    author: "Melinda Gates"
  },
  {
    quote: "A woman with a voice is, by definition, a strong woman.",
    author: "Melinda Gates"
  },
  {
    quote: "Women are the largest untapped reservoir of talent in the world.",
    author: "Hillary Clinton"
  },
  {
    quote: "When women support each other, incredible things happen.",
    author: "Unknown"
  },
  {
    quote: "Educating girls is not just the right thing to do, it's the smart thing to do.",
    author: "Kofi Annan"
  }
];

const womenFacts = [
  {
    fact: "When women earn income, they reinvest 90% of it into their families and communities, compared to 35% for men.",
    impact: "Economic empowerment creates ripple effects of positive change."
  },
  {
    fact: "Only 24% of national parliamentarians worldwide are women.",
    impact: "Your support helps advocate for better women's representation in leadership."
  },
  {
    fact: "Girls who complete secondary education are 6 times less likely to marry as children.",
    impact: "Education is the key to breaking cycles of poverty and early marriage."
  },
  {
    fact: "Women represent 70% of the world's poor, despite making up 50% of the population.",
    impact: "Every donation helps bridge the gender gap in economic opportunities."
  },
  {
    fact: "130 million girls worldwide are out of school.",
    impact: "Your contribution can help provide education access to girls in need."
  },
  {
    fact: "Women perform 66% of the world's work but earn only 10% of the world's income.",
    impact: "Supporting women's empowerment creates fairer economic opportunities."
  },
  {
    fact: "Companies with gender-diverse leadership teams are 15% more likely to outperform their competitors.",
    impact: "Empowering women benefits entire societies and economies."
  },
  {
    fact: "1 in 3 women worldwide experiences physical or sexual violence in her lifetime.",
    impact: "Your support helps create safe spaces and support systems for women."
  },
  {
    fact: "Women own less than 20% of the world's land, despite making up 43% of the agricultural workforce.",
    impact: "Supporting women's land rights empowers rural communities."
  },
  {
    fact: "Every additional year of primary school increases girls' eventual wages by 10-20%.",
    impact: "Education is one of the most powerful tools for women's economic empowerment."
  }
];

const InspirationalContent = ({ type = 'quote' }) => {
  const [content, setContent] = useState(null);

  useEffect(() => {
    const getRandomContent = () => {
      if (type === 'quote') {
        const randomIndex = Math.floor(Math.random() * inspirationalQuotes.length);
        setContent(inspirationalQuotes[randomIndex]);
      } else {
        const randomIndex = Math.floor(Math.random() * womenFacts.length);
        setContent(womenFacts[randomIndex]);
      }
    };

    getRandomContent();
  }, [type]);

  if (!content) return null;

  if (type === 'quote') {
    return (
      <div className="inspirational-quote fade-in">
        <p className="quote-text" style={{ 
          fontStyle: 'italic', 
          fontSize: '1.1rem', 
          lineHeight: '1.6',
          color: 'var(--text-dark)',
          marginBottom: '1rem'
        }}>
          {content.quote}
        </p>
        <p className="quote-author" style={{ 
          fontWeight: '600', 
          color: 'var(--primary-color)',
          fontSize: '0.95rem'
        }}>
          — {content.author}
        </p>
      </div>
    );
  }

  return (
    <div className="women-fact fade-in">
      <h4 style={{ 
        color: 'var(--primary-color)', 
        marginBottom: '0.5rem',
        fontSize: '1.1rem'
      }}>
        Did You Know?
      </h4>
      <p style={{ 
        fontSize: '1rem', 
        lineHeight: '1.5', 
        marginBottom: '1rem',
        color: 'var(--text-dark)'
      }}>
        <strong>{content.fact}</strong>
      </p>
      <p style={{ 
        fontSize: '0.9rem', 
        color: 'var(--secondary-color)',
        fontWeight: '500'
      }}>
        💪 {content.impact}
      </p>
    </div>
  );
};

export default InspirationalContent;
