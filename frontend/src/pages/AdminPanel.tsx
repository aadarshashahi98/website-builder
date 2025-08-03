import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { adminAPI } from '../services/api';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner';
import { Shield, Eye, Ban, Trash2, MessageSquare, Users, Globe, Flag } from 'lucide-react';

interface ContentFlag {
  _id: string;
  websiteId: { name: string; domain: string };
  userId: { fullName: string; email: string };
  flagType: string;
  flaggedContent: string;
  severity: string;
  status: string;
  reviewedBy?: { fullName: string };
  reviewNotes: string;
  action: string;
  createdAt: string;
}

interface AdminStats {
  totalUsers: number;
  totalWebsites: number;
  pendingFlags: number;
  bannedUsers: number;
}

const AdminPanel = () => {
  const { user } = useAuth();
  const [flags, setFlags] = useState<ContentFlag[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [selectedFlag, setSelectedFlag] = useState<ContentFlag | null>(null);
  const [reviewAction, setReviewAction] = useState('');
  const [reviewNotes, setReviewNotes] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('pending');

  useEffect(() => {
    if ((user as any)?.role === 'admin') {
      loadAdminData();
    }
  }, [user, currentPage, statusFilter]);

  const loadAdminData = async () => {
    try {
      const [flagsResponse, statsResponse] = await Promise.all([
        adminAPI.getFlags(statusFilter, currentPage),
        adminAPI.getStats()
      ]);
      setFlags(flagsResponse.flags);
      setStats(statsResponse.stats);
    } catch (error) {
      console.error('Admin data error:', error);
      toast.error('Failed to load admin data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReviewFlag = async () => {
    if (!selectedFlag || !reviewAction) return;

    try {
      await adminAPI.reviewFlag(selectedFlag._id, reviewAction, reviewNotes);
      toast.success('Flag reviewed successfully');
      setSelectedFlag(null);
      setReviewAction('');
      setReviewNotes('');
      loadAdminData();
    } catch (error) {
      console.error('Review flag error:', error);
      toast.error('Failed to review flag');
    }
  };

  const getSeverityBadge = (severity: string) => {
    const colors = {
      low: 'bg-yellow-100 text-yellow-800',
      medium: 'bg-orange-100 text-orange-800',
      high: 'bg-red-100 text-red-800',
      critical: 'bg-red-600 text-white'
    };
    return (
      <Badge className={colors[severity as keyof typeof colors] || colors.medium}>
        {severity}
      </Badge>
    );
  };

  const getActionIcon = (action: string) => {
    const icons = {
      warning: <MessageSquare className="w-4 h-4" />,
      content_removed: <Trash2 className="w-4 h-4" />,
      website_suspended: <Ban className="w-4 h-4" />,
      user_banned: <Users className="w-4 h-4" />
    };
    return icons[action as keyof typeof icons] || <Eye className="w-4 h-4" />;
  };

  if ((user as any)?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardContent className="p-8 text-center">
            <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Access Denied</h2>
            <p className="text-gray-600">You don't have permission to access the admin panel.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Shield className="w-8 h-8 mr-3 text-blue-600" />
            Admin Panel
          </h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Users className="w-8 h-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Users</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Globe className="w-8 h-8 text-green-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Websites</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalWebsites}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Flag className="w-8 h-8 text-orange-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Pending Flags</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.pendingFlags}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Ban className="w-8 h-8 text-red-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Banned Users</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.bannedUsers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Content Flags */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Content Flags</CardTitle>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="reviewed">Reviewed</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {flags.map((flag) => (
                <div key={flag._id} className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {getSeverityBadge(flag.severity)}
                        <Badge variant="outline">{flag.flagType.replace('_', ' ')}</Badge>
                        <span className="text-sm text-gray-500">
                          {new Date(flag.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        <strong>Website:</strong> {flag.websiteId?.name} ({flag.websiteId?.domain})
                      </p>
                      <p className="text-sm text-gray-600 mb-2">
                        <strong>User:</strong> {flag.userId?.fullName} ({flag.userId?.email})
                      </p>
                      <p className="text-sm text-gray-900 bg-gray-100 p-2 rounded">
                        {flag.flaggedContent.substring(0, 200)}
                        {flag.flaggedContent.length > 200 && '...'}
                      </p>
                      {flag.reviewNotes && (
                        <p className="text-sm text-blue-600 mt-2">
                          <strong>Review Notes:</strong> {flag.reviewNotes}
                        </p>
                      )}
                    </div>
                    <div className="ml-4">
                      {flag.status === 'pending' ? (
                        <Button
                          size="sm"
                          onClick={() => setSelectedFlag(flag)}
                        >
                          Review
                        </Button>
                      ) : (
                        <div className="flex items-center space-x-2">
                          {getActionIcon(flag.action)}
                          <span className="text-sm text-gray-600 capitalize">
                            {flag.action.replace('_', ' ')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Review Flag Modal */}
      <Dialog open={!!selectedFlag} onOpenChange={() => setSelectedFlag(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Review Content Flag</DialogTitle>
            <DialogDescription>
              Take action on this flagged content
            </DialogDescription>
          </DialogHeader>
          {selectedFlag && (
            <div className="space-y-4">
              <div>
                <Label>Flagged Content</Label>
                <div className="bg-gray-100 p-3 rounded text-sm">
                  {selectedFlag.flaggedContent}
                </div>
              </div>
              
              <div>
                <Label htmlFor="action">Action</Label>
                <Select value={reviewAction} onValueChange={setReviewAction}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select action" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Action</SelectItem>
                    <SelectItem value="warning">Send Warning</SelectItem>
                    <SelectItem value="content_removed">Remove Content</SelectItem>
                    <SelectItem value="website_suspended">Suspend Website</SelectItem>
                    <SelectItem value="user_banned">Ban User</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="notes">Review Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Add notes about your decision..."
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                />
              </div>

              <div className="flex space-x-2">
                <Button onClick={handleReviewFlag} disabled={!reviewAction}>
                  Submit Review
                </Button>
                <Button variant="outline" onClick={() => setSelectedFlag(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminPanel;
