import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Brain, 
  CheckCircle, 
  AlertTriangle, 
  Lightbulb, 
  Target, 
  User, 
  Mail, 
  Phone, 
  Briefcase, 
  GraduationCap,
  Star,
  TrendingUp,
  Download,
  Share2
} from "lucide-react";
import { CVAnalysisResult } from "@/services/cvAnalysisService";
import { findLiveJobMatches, LiveJobMatch } from "@/services/jobMatchService";
import { useState } from "react";

interface CVAnalysisResultsProps {
  result: CVAnalysisResult;
  fileName: string;
  onDownloadReport?: () => void;
  onShareReport?: () => void;
}

export const CVAnalysisResults = ({ 
  result, 
  fileName, 
  onDownloadReport, 
  onShareReport 
}: CVAnalysisResultsProps) => {
  const [liveMatches, setLiveMatches] = useState<LiveJobMatch[] | null>(null);
  const [loadingMatches, setLoadingMatches] = useState(false);
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBadgeVariant = (score: number) => {
    if (score >= 80) return "default";
    if (score >= 60) return "secondary";
    return "destructive";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <Brain className="w-8 h-8 text-primary" />
          <h2 className="text-3xl font-bold">CV Analysis Complete</h2>
        </div>
        <p className="text-muted-foreground">
          AI-powered analysis of <span className="font-semibold">{fileName}</span>
        </p>
      </div>

      {/* Overall Scores */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              ATS Compatibility Score
            </CardTitle>
            <CardDescription>
              How well your CV will pass through Applicant Tracking Systems
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className={`text-4xl font-bold ${getScoreColor(result.analysis.atsScore)}`}>
                {result.analysis.atsScore}%
              </div>
              <Progress value={result.analysis.atsScore} className="mt-2" />
            </div>
            <Badge variant={getScoreBadgeVariant(result.analysis.atsScore)} className="w-full justify-center">
              {result.analysis.atsScore >= 80 ? "Excellent" : 
               result.analysis.atsScore >= 60 ? "Good" : "Needs Improvement"}
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5" />
              Overall Score
            </CardTitle>
            <CardDescription>
              Comprehensive assessment of your CV quality
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className={`text-4xl font-bold ${getScoreColor(result.analysis.overallScore)}`}>
                {result.analysis.overallScore}%
              </div>
              <Progress value={result.analysis.overallScore} className="mt-2" />
            </div>
            <Badge variant={getScoreBadgeVariant(result.analysis.overallScore)} className="w-full justify-center">
              {result.analysis.overallScore >= 80 ? "Outstanding" : 
               result.analysis.overallScore >= 60 ? "Good" : "Needs Work"}
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Extracted Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Extracted Information
          </CardTitle>
          <CardDescription>
            Key details identified by AI analysis
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Contact Information */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Contact Information</h4>
              <div className="space-y-2">
                {result.extractedInfo.name && (
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span>{result.extractedInfo.name}</span>
                  </div>
                )}
                {result.extractedInfo.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span>{result.extractedInfo.email}</span>
                  </div>
                )}
                {result.extractedInfo.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span>{result.extractedInfo.phone}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Skills Identified</h4>
              <div className="flex flex-wrap gap-2">
                {result.extractedInfo.skills.map((skill, index) => (
                  <Badge key={index} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Experience & Education */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-lg flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                Experience
              </h4>
              <div className="space-y-2">
                {result.extractedInfo.experience.map((exp, index) => (
                  <div key={index} className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-sm">{exp}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-lg flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                Education
              </h4>
              <div className="space-y-2">
                {result.extractedInfo.education.map((edu, index) => (
                  <div key={index} className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-sm">{edu}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Analysis Results */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Strengths */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              Strengths
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {result.analysis.strengths.map((strength, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">{strength}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weaknesses */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="w-5 h-5" />
              Areas for Improvement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {result.analysis.weaknesses.map((weakness, index) => (
                <div key={index} className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">{weakness}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Suggestions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-600">
              <Lightbulb className="w-5 h-5" />
              Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {result.analysis.suggestions.map((suggestion, index) => (
                <div key={index} className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">{suggestion}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            AI Summary
          </CardTitle>
          <CardDescription>
            Comprehensive analysis generated by AI
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">
            {result.summary}
          </p>
        </CardContent>
      </Card>

      {/* Job Matches */}
      {result.jobMatches.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Recommended Job Matches
            </CardTitle>
            <CardDescription>
              Roles that match your skills and experience
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {result.jobMatches.map((match, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{match.role}</h4>
                    <Badge variant={getScoreBadgeVariant(match.matchScore)}>
                      {match.matchScore}% Match
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{match.reason}</p>
                  <Progress value={match.matchScore} className="mt-2" />
                  {(match.linkedinUrl || match.googleJobsUrl) && (
                    <div className="mt-3 flex flex-wrap gap-3">
                      {match.linkedinUrl && (
                        <a
                          href={match.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline text-sm"
                        >
                          View on LinkedIn
                        </a>
                      )}
                      {match.googleJobsUrl && (
                        <a
                          href={match.googleJobsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline text-sm"
                        >
                          View on Google Jobs
                        </a>
                      )}
                      {(match.linkedinUrl || match.googleJobsUrl) && (
                        <button
                          type="button"
                          onClick={() => {
                            const url = match.linkedinUrl || match.googleJobsUrl!;
                            navigator.clipboard?.writeText(url).catch(() => {});
                          }}
                          className="text-xs text-muted-foreground hover:underline"
                          title="Copy link"
                        >
                          Copy link
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-2">
                <Button
                  disabled={loadingMatches}
                  onClick={async () => {
                    try {
                      setLoadingMatches(true);
                      setLiveMatches(null);
                      const profile = {
                        skills: result.extractedInfo.skills,
                        jobTitles: result.extractedInfo.jobTitles.length ? result.extractedInfo.jobTitles : ["Engineer"],
                        location: undefined,
                      };
                      const data = await findLiveJobMatches(profile);
                      setLiveMatches(data);
                    } finally {
                      setLoadingMatches(false);
                    }
                  }}
                  className="mt-2"
                >
                  {loadingMatches ? "Finding live jobs..." : "Find Job Matches"}
                </Button>
              </div>
              {liveMatches && (
                <div className="mt-4 space-y-3">
                  {liveMatches.map(j => (
                    <div key={j.id} className="p-4 rounded-lg border">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold">{j.title}</div>
                          {j.company && <div className="text-sm text-muted-foreground">{j.company} {j.location ? `• ${j.location}` : ''}</div>}
                        </div>
                        <Badge variant={getScoreBadgeVariant(j.matchScore)}>{j.matchScore}%</Badge>
                      </div>
                      {j.descriptionSnippet && (
                        <p className="text-sm text-muted-foreground mt-2">{j.descriptionSnippet}</p>
                      )}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {j.applyUrl && (
                          <a href={j.applyUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline text-sm">Apply / View</a>
                        )}
                        {j.missingSkills.length > 0 && (
                          <span className="text-xs text-muted-foreground">Missing: {j.missingSkills.slice(0,5).join(', ')}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button onClick={onDownloadReport} size="lg" className="flex items-center gap-2">
          <Download className="w-4 h-4" />
          Download Report
        </Button>
        <Button onClick={onShareReport} variant="outline" size="lg" className="flex items-center gap-2">
          <Share2 className="w-4 h-4" />
          Share Results
        </Button>
      </div>
    </div>
  );
};


