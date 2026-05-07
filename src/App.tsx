import { useState, useRef } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { SkillsGrid } from '@/components/skills/SkillsGrid';
import { CategoryFilter } from '@/components/filters/CategoryFilter';
import { skills as allSkills } from '@/data/skills';
import { Category } from '@/types/skills';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const skillsSectionRef = useRef<HTMLDivElement>(null);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleExploreClick = () => {
    skillsSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredSkills = allSkills.filter((skill) => {
    const matchesSearch =
      searchQuery === '' ||
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'All' || skill.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header onSearch={handleSearch} />

      <main className="flex-1">
        <Hero onExploreClick={handleExploreClick} />

        <section ref={skillsSectionRef} className="py-8 sm:py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <h2 className="text-lg font-medium text-foreground mb-4">Browse Skills</h2>
              <CategoryFilter
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>

            <div className="text-sm text-muted-foreground mb-4">
              {filteredSkills.length} skill{filteredSkills.length !== 1 ? 's' : ''} found
            </div>

            <SkillsGrid skills={filteredSkills} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;