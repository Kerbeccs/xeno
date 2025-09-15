import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Sparkles, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';

interface MessageSuggestion {
  subject: string;
  body: string;
  tone: string;
}

interface AIMessageGeneratorProps {
  onMessageSelect: (message: MessageSuggestion) => void;
  customerData?: any;
}

const AIMessageGenerator: React.FC<AIMessageGeneratorProps> = ({ onMessageSelect, customerData }) => {
  const [campaignObjective, setCampaignObjective] = useState('');
  const [audienceType, setAudienceType] = useState('General Audience');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<MessageSuggestion[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const audienceTypes = [
    'General Audience',
    'High Value Customers',
    'Inactive Customers',
    'New Customers',
    'VIP Customers',
    'Churned Customers'
  ];

  const generateSuggestions = async () => {
    if (!campaignObjective.trim()) {
      toast.error('Please enter a campaign objective');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch('/api/campaigns/ai/message-suggestions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          campaignObjective,
          audienceType,
          customerData: customerData || {}
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setSuggestions(data.data);
        toast.success('AI suggestions generated successfully!');
      } else {
        toast.error('Failed to generate suggestions');
      }
    } catch (error) {
      console.error('Error generating suggestions:', error);
      toast.error('Failed to generate suggestions');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      toast.success('Copied to clipboard!');
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (error) {
      toast.error('Failed to copy to clipboard');
    }
  };

  const selectMessage = (message: MessageSuggestion) => {
    onMessageSelect(message);
    toast.success('Message selected!');
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-purple-500" />
          AI Message Generator
        </CardTitle>
        <p className="text-sm text-gray-600">
          Generate personalized message suggestions using AI
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Campaign Objective
          </label>
          <Textarea
            value={campaignObjective}
            onChange={(e) => setCampaignObjective(e.target.value)}
            placeholder="e.g., Bring back inactive users, Promote new products, Increase customer engagement"
            className="w-full"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Target Audience Type
          </label>
          <Select value={audienceType} onValueChange={setAudienceType}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {audienceTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button 
          onClick={generateSuggestions} 
          disabled={loading || !campaignObjective.trim()}
          className="w-full"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 mr-2" />
              Generate AI Suggestions
            </>
          )}
        </Button>

        {suggestions.length > 0 && (
          <div className="space-y-4">
            <h4 className="font-semibold">AI-Generated Suggestions:</h4>
            {suggestions.map((suggestion, index) => (
              <Card key={index} className="border-l-4 border-l-purple-500">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="text-xs">
                      {suggestion.tone}
                    </Badge>
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(suggestion.subject, index * 2)}
                      >
                        {copiedIndex === index * 2 ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => selectMessage(suggestion)}
                      >
                        Select
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm font-medium text-gray-700">Subject:</p>
                      <p className="text-sm text-gray-600">{suggestion.subject}</p>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-gray-700">Message:</p>
                      <p className="text-sm text-gray-600 whitespace-pre-wrap">
                        {suggestion.body}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AIMessageGenerator;
