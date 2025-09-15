import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Plus, Eye, BarChart3, Users, Mail, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';

interface Campaign {
  _id: string;
  name: string;
  audienceSize: number;
  sentCount: number;
  failedCount: number;
  createdAt: string;
  createdBy: {
    name: string;
    email: string;
  };
  rules: Array<{
    field: string;
    operator: string;
    value: any;
  }>;
  logicOperator: string;
  messageTemplate: string;
}

const CampaignHistory: React.FC = () => {
  const navigate = useNavigate();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);

  // Fetch campaigns on component mount
  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/campaigns');
      const data = await response.json();
      
      if (data.success) {
        setCampaigns(data.data);
      } else {
        toast.error('Failed to fetch campaigns');
      }
    } catch (error) {
      console.error('Error fetching campaigns:', error);
      toast.error('Failed to fetch campaigns');
    } finally {
      setLoading(false);
    }
  };

  const getDeliveryRate = (sent: number, failed: number) => {
    const total = sent + failed;
    if (total === 0) return 0;
    return Math.round((sent / total) * 100);
  };

  const getStatusBadge = (campaign: Campaign) => {
    const deliveryRate = getDeliveryRate(campaign.sentCount, campaign.failedCount);
    
    if (deliveryRate >= 90) {
      return <Badge className="bg-green-100 text-green-800">Excellent</Badge>;
    } else if (deliveryRate >= 70) {
      return <Badge className="bg-yellow-100 text-yellow-800">Good</Badge>;
    } else {
      return <Badge className="bg-red-100 text-red-800">Needs Attention</Badge>;
    }
  };

  const formatRules = (rules: Campaign['rules'], logicOperator: string) => {
    if (rules.length === 0) return 'No rules defined';
    
    const ruleStrings = rules.map(rule => {
      const operatorMap: { [key: string]: string } = {
        '>': 'greater than',
        '<': 'less than',
        '>=': 'greater than or equal to',
        '<=': 'less than or equal to',
        '==': 'equals',
        '!=': 'not equals'
      };
      
      const fieldMap: { [key: string]: string } = {
        'totalSpend': 'Total Spend',
        'visitCount': 'Visit Count',
        'lastVisitDate': 'Last Visit Date',
        'inactiveDays': 'Inactive Days'
      };
      
      return `${fieldMap[rule.field] || rule.field} ${operatorMap[rule.operator] || rule.operator} ${rule.value}`;
    });
    
    return ruleStrings.join(` ${logicOperator} `);
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4 max-w-6xl">
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin" />
          <span className="ml-2">Loading campaigns...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Campaign History</h1>
          <p className="text-gray-600 mt-2">Manage and monitor your marketing campaigns</p>
        </div>
        <Button onClick={() => navigate('/campaigns/new')} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Create Campaign
        </Button>
      </div>

      {campaigns.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <BarChart3 className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No campaigns yet</h3>
            <p className="text-gray-500 mb-4">Create your first campaign to get started</p>
            <Button onClick={() => navigate('/campaigns/new')}>
              Create Your First Campaign
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {campaigns.map((campaign) => (
            <Card key={campaign._id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{campaign.name}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">
                      Created by {campaign.createdBy?.name || 'Unknown'} on{' '}
                      {format(new Date(campaign.createdAt), 'MMM dd, yyyy')}
                    </p>
                  </div>
                  {getStatusBadge(campaign)}
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-600">Audience Size</p>
                      <p className="font-semibold">{campaign.audienceSize}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-green-500" />
                    <div>
                      <p className="text-sm text-gray-600">Sent</p>
                      <p className="font-semibold text-green-600">{campaign.sentCount}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-red-500" />
                    <div>
                      <p className="text-sm text-gray-600">Failed</p>
                      <p className="font-semibold text-red-600">{campaign.failedCount}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-purple-500" />
                    <div>
                      <p className="text-sm text-gray-600">Delivery Rate</p>
                      <p className="font-semibold">
                        {getDeliveryRate(campaign.sentCount, campaign.failedCount)}%
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-1">Segmentation Rules:</p>
                  <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                    {formatRules(campaign.rules, campaign.logicOperator)}
                  </p>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-1">Message Template:</p>
                  <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded max-h-20 overflow-y-auto">
                    {campaign.messageTemplate}
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedCampaign(campaign)}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View Details
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(`/campaigns/${campaign._id}/analytics`)}
                  >
                    <BarChart3 className="h-4 w-4 mr-1" />
                    Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Campaign Details Modal */}
      {selectedCampaign && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle>{selectedCampaign.name}</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedCampaign(null)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Campaign Statistics</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 p-3 rounded">
                      <p className="text-sm text-blue-600">Audience Size</p>
                      <p className="text-2xl font-bold text-blue-800">{selectedCampaign.audienceSize}</p>
                    </div>
                    <div className="bg-green-50 p-3 rounded">
                      <p className="text-sm text-green-600">Delivery Rate</p>
                      <p className="text-2xl font-bold text-green-800">
                        {getDeliveryRate(selectedCampaign.sentCount, selectedCampaign.failedCount)}%
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Segmentation Rules</h4>
                  <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                    {formatRules(selectedCampaign.rules, selectedCampaign.logicOperator)}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Message Template</h4>
                  <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                    {selectedCampaign.messageTemplate}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Campaign Details</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Created:</span> {format(new Date(selectedCampaign.createdAt), 'PPpp')}</p>
                    <p><span className="font-medium">Created By:</span> {selectedCampaign.createdBy?.name || 'Unknown'}</p>
                    <p><span className="font-medium">Messages Sent:</span> {selectedCampaign.sentCount}</p>
                    <p><span className="font-medium">Messages Failed:</span> {selectedCampaign.failedCount}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default CampaignHistory;