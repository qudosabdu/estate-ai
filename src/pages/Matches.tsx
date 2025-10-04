
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, ArrowLeft, Star, MapPin, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

const Matches = () => {
  const mockMatches = [
    {
      id: '1',
      type: 'buyer',
      name: 'Sarah Johnson',
      location: 'Miami, FL',
      budget: '$200K - $300K',
      propertyType: 'Single Family',
      matchScore: 95,
      description: 'Looking for a 3BR/2BA home in good condition, preferably with a pool.',
      lastActive: '2 hours ago',
    },
    {
      id: '2',
      type: 'seller',
      name: 'Mike Rodriguez',
      location: 'Orlando, FL',
      budget: '$275K',
      propertyType: 'Condo',
      matchScore: 88,
      description: '2BR/2BA luxury condo in downtown area, recently renovated.',
      lastActive: '1 day ago',
    },
    {
      id: '3',
      type: 'investor',
      name: 'Real Estate Solutions LLC',
      location: 'Tampa, FL',
      budget: '$150K - $500K',
      propertyType: 'Investment Properties',
      matchScore: 82,
      description: 'Wholesale deals and fix-and-flip opportunities. Cash ready.',
      lastActive: '3 hours ago',
    },
  ];

  const getMatchTypeColor = (type: string) => {
    switch (type) {
      case 'buyer': return 'bg-green-100 text-green-800';
      case 'seller': return 'bg-blue-100 text-blue-800';
      case 'investor': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    return 'text-orange-600';
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <Link to="/chat">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Your Matches</h1>
            <p className="text-muted-foreground">AI-powered connections for your real estate needs</p>
          </div>
        </div>

        {/* Matches Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockMatches.map((match) => (
            <Card key={match.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{match.name}</CardTitle>
                    <Badge className={`mt-2 ${getMatchTypeColor(match.type)}`}>
                      {match.type.charAt(0).toUpperCase() + match.type.slice(1)}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <div className={`flex items-center space-x-1 ${getScoreColor(match.matchScore)}`}>
                      <Star className="w-4 h-4" />
                      <span className="font-semibold">{match.matchScore}%</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{match.lastActive}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{match.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  <span>{match.budget}</span>
                </div>
                <p className="text-sm font-medium">{match.propertyType}</p>
                <p className="text-sm text-muted-foreground">{match.description}</p>
                <Button className="w-full" size="sm">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {mockMatches.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No matches yet</h3>
            <p className="text-muted-foreground mb-4">
              Submit your property details or requirements to start getting matches!
            </p>
            <Link to="/chat">
              <Button>Start Chatting</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Matches;
