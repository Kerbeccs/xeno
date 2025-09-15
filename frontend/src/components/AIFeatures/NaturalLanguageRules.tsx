import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

interface NaturalLanguageRulesProps {
  onRulesGenerated: (rules: any) => void;
}

const NaturalLanguageRules: React.FC<NaturalLanguageRulesProps> = ({ onRulesGenerated }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedRules, setGeneratedRules] = useState<any>(null);

  const exampleQueries = [
    "People who haven't shopped in 6 months and spent over ₹5K",
    "Customers with more than 10 visits and total spend greater than ₹20,000",
    "Inactive users for 90 days or more",
    "High value customers who visited recently",
    "New customers who made their first purchase last month"
  ];

  const generateRules = async () => {
    if (!query.trim()) {
      toast.error('Please enter a natural language query');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch('/api/campaigns/ai/natural-language-rules', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          naturalLanguageQuery: query
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setGeneratedRules(data.data);
        onRulesGenerated(data.data);
        toast.success('Rules generated successfully!');
      } else {
        toast.error('Failed to generate rules');
      }
    } catch (error) {
      console.error('Error generating rules:', error);
      toast.error('Failed to generate rules');
    } finally {
      setLoading(false);
    }
  };

  const formatRule = (rule: any) => {
    const fieldMap: { [key: string]: string } = {
      'totalSpend': 'Total Spend',
      'visitCount': 'Visit Count',
      'lastVisitDate': 'Last Visit Date',
      'inactiveDays': 'Inactive Days',
      'averageOrderValue': 'Average Order Value',
      'lifetimeValue': 'Lifetime Value'
    };

    const operatorMap: { [key: string]: string } = {
      '>': 'greater than',
      '<': 'less than',
      '>=': 'greater than or equal to',
      '<=': 'less than or equal to',
      '==': 'equals',
      '!=': 'not equals',
      'contains': 'contains',
      'not_contains': 'does not contain'
    };

    return `${fieldMap[rule.field] || rule.field} ${operatorMap[rule.operator] || rule.operator} ${rule.value}`;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-blue-500" />
          Natural Language to Rules
        </CardTitle>
        <p className="text-sm text-gray-600">
          Convert your natural language description into segmentation rules
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Describe your target audience
          </label>
          <Textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., People who haven't shopped in 6 months and spent over ₹5K"
            className="w-full"
            rows={3}
          />
        </div>

        <div>
          <p className="text-sm font-medium mb-2">Example queries:</p>
          <div className="space-y-1">
            {exampleQueries.map((example, index) => (
              <button
                key={index}
                onClick={() => setQuery(example)}
                className="block w-full text-left text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 p-2 rounded"
              >
                "{example}"
              </button>
            ))}
          </div>
        </div>

        <Button 
          onClick={generateRules} 
          disabled={loading || !query.trim()}
          className="w-full"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Generating Rules...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 mr-2" />
              Generate Rules
            </>
          )}
        </Button>

        {generatedRules && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle className="h-4 w-4" />
              <span className="font-medium">Generated Rules:</span>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="mb-2">
                <span className="font-medium">Logic Operator: </span>
                <span className="font-mono bg-white px-2 py-1 rounded text-sm">
                  {generatedRules.logicOperator}
                </span>
              </div>
              
              <div>
                <span className="font-medium">Rules:</span>
                <ul className="mt-2 space-y-1">
                  {generatedRules.rules.map((rule: any, index: number) => (
                    <li key={index} className="text-sm">
                      <span className="font-mono bg-white px-2 py-1 rounded">
                        {formatRule(rule)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default NaturalLanguageRules;
