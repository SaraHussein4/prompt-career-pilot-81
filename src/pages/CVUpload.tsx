import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { CVAnalysisResults } from "@/components/CVAnalysisResults";
import { cvAnalysisService, CVAnalysisResult } from "@/services/cvAnalysisService";
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  ArrowLeft, 
  Brain,
  X,
  Download,
  Eye,
  Loader2,
  Type
} from "lucide-react";

interface UploadedFile {
  file: File;
  id: string;
  status: 'uploading' | 'success' | 'error';
  error?: string;
}

const CVUpload = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<CVAnalysisResult | null>(null);
  const [analyzedFileName, setAnalyzedFileName] = useState<string>("");
  const [manualText, setManualText] = useState<string>("");
  const [showTextInput, setShowTextInput] = useState<boolean>(false);

  const acceptedFileTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain'
  ];

  const acceptedExtensions = ['.pdf', '.doc', '.docx', '.txt'];
  const maxFileSize = 10 * 1024 * 1024; // 10MB

  const validateFile = (file: File): string | null => {
    if (!acceptedFileTypes.includes(file.type)) {
      return `File type not supported. Please upload: ${acceptedExtensions.join(', ')}`;
    }
    if (file.size > maxFileSize) {
      return 'File size too large. Maximum size is 10MB.';
    }
    return null;
  };

  const handleFileSelect = async (files: FileList | null) => {
    if (!files) return;

    const newFiles: UploadedFile[] = Array.from(files).map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      status: 'uploading' as const
    }));

    setUploadedFiles(prev => [...prev, ...newFiles]);
    setIsUploading(true);

    // Simulate file upload process
    for (const uploadedFile of newFiles) {
      const error = validateFile(uploadedFile.file);
      
      if (error) {
        setUploadedFiles(prev => 
          prev.map(f => 
            f.id === uploadedFile.id 
              ? { ...f, status: 'error' as const, error }
              : f
          )
        );
      } else {
        // Simulate upload delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setUploadedFiles(prev => 
          prev.map(f => 
            f.id === uploadedFile.id 
              ? { ...f, status: 'success' as const }
              : f
          )
        );
      }
    }

    setIsUploading(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const removeFile = (id: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id));
  };

  const processCV = async () => {
    const successfulUploads = uploadedFiles.filter(f => f.status === 'success');
    
    if (successfulUploads.length > 0) {
      setIsAnalyzing(true);
      setAnalysisResult(null);
      
      try {
        // Analyze the first successful upload
        const fileToAnalyze = successfulUploads[0];
        setAnalyzedFileName(fileToAnalyze.file.name);
        
        const result = await cvAnalysisService.analyzeCV(fileToAnalyze.file);
        setAnalysisResult(result);
      } catch (error) {
        console.error('Error analyzing CV:', error);
        alert('Failed to analyze CV. Please try again.');
      } finally {
        setIsAnalyzing(false);
      }
    } else if (manualText.trim()) {
      setIsAnalyzing(true);
      setAnalysisResult(null);
      
      try {
        setAnalyzedFileName("Manual Text Input");
        
        // Create a temporary file-like object for manual text
        const tempFile = new File([manualText], "manual-input.txt", { type: "text/plain" });
        const result = await cvAnalysisService.analyzeCV(tempFile);
        setAnalysisResult(result);
      } catch (error) {
        console.error('Error analyzing manual text:', error);
        alert('Failed to analyze CV text. Please try again.');
      } finally {
        setIsAnalyzing(false);
      }
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto max-w-6xl px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => navigate("/")}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Button>
              <div className="flex items-center gap-2">
                <Brain className="w-6 h-6 text-primary" />
                <span className="text-xl font-bold">CV Upload & Analysis</span>
              </div>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <Upload className="w-3 h-3 mr-2" />
              AI-Powered
            </Badge>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="space-y-8">
          {/* Introduction */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold">
              Upload Your CV for
              <span className="text-primary block">AI-Powered Analysis</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get instant feedback on your resume with our advanced AI that analyzes ATS compatibility, 
              suggests improvements, and helps optimize your CV for better job matches.
            </p>
          </div>

          {/* Upload Area */}
          <Card className="border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors">
            <CardContent className="p-8">
              <div
                className={`text-center space-y-6 transition-colors ${
                  isDragOver ? 'text-primary' : 'text-muted-foreground'
                }`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
              >
                <div className="space-y-4">
                  <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Upload className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-semibold">Drop your CV here</h3>
                    <p className="text-lg">or click to browse files</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    size="lg"
                    className="px-8"
                    disabled={isUploading}
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Choose Files
                  </Button>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept={acceptedExtensions.join(',')}
                    onChange={(e) => handleFileSelect(e.target.files)}
                    className="hidden"
                  />

                  <div className="text-sm space-y-1">
                    <p>Supported formats: {acceptedExtensions.join(', ')}</p>
                    <p>Maximum file size: 10MB</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Uploaded Files */}
          {uploadedFiles.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Uploaded Files
                </CardTitle>
                <CardDescription>
                  Review your uploaded files and their processing status
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {uploadedFiles.map((uploadedFile) => (
                  <div
                    key={uploadedFile.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium">{uploadedFile.file.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatFileSize(uploadedFile.file.size)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {uploadedFile.status === 'uploading' && (
                        <div className="flex items-center gap-2 text-blue-600">
                          <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                          <span className="text-sm">Uploading...</span>
                        </div>
                      )}
                      
                      {uploadedFile.status === 'success' && (
                        <div className="flex items-center gap-2 text-green-600">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm">Uploaded</span>
                        </div>
                      )}
                      
                      {uploadedFile.status === 'error' && (
                        <div className="flex items-center gap-2 text-red-600">
                          <AlertCircle className="w-4 h-4" />
                          <span className="text-sm">{uploadedFile.error}</span>
                        </div>
                      )}

                      <div className="flex gap-2">
                        {uploadedFile.status === 'success' && (
                          <>
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 mr-2" />
                              Preview
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="w-4 h-4 mr-2" />
                              Download
                            </Button>
                          </>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(uploadedFile.id)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Manual Text Input Option */}
          {!analysisResult && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Type className="w-5 h-5" />
                  Alternative: Paste Your CV Text
                </CardTitle>
                <CardDescription>
                  If file upload doesn't work, you can paste your CV text directly here
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {!showTextInput ? (
                  <Button
                    onClick={() => setShowTextInput(true)}
                    variant="outline"
                    className="w-full"
                  >
                    <Type className="w-4 h-4 mr-2" />
                    Paste CV Text Instead
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <Textarea
                      placeholder="Paste your CV text here... (Name, Contact Info, Experience, Education, Skills, etc.)"
                      value={manualText}
                      onChange={(e) => setManualText(e.target.value)}
                      className="min-h-[200px]"
                    />
                    <div className="flex gap-2">
                      <Button
                        onClick={() => setShowTextInput(false)}
                        variant="outline"
                        size="sm"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={processCV}
                        disabled={!manualText.trim() || isAnalyzing}
                        size="sm"
                      >
                        {isAnalyzing ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <Brain className="w-4 h-4 mr-2" />
                            Analyze Text
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Process Button */}
          {uploadedFiles.some(f => f.status === 'success') && !analysisResult && (
            <div className="text-center">
              <Button
                onClick={processCV}
                size="lg"
                className="px-8"
                disabled={isUploading || isAnalyzing}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing with AI...
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4 mr-2" />
                    Analyze My CV with AI
                  </>
                )}
              </Button>
            </div>
          )}

          {/* Analysis Results */}
          {analysisResult && (
            <div className="mt-8">
              <CVAnalysisResults
                result={analysisResult}
                fileName={analyzedFileName}
                onDownloadReport={() => {
                  // Implement download functionality
                  console.log('Download report');
                }}
                onShareReport={() => {
                  // Implement share functionality
                  console.log('Share report');
                }}
              />
            </div>
          )}

          {/* Features Preview */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">ATS Optimization</h3>
                <p className="text-sm text-muted-foreground">
                  Ensure your CV passes through Applicant Tracking Systems
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">AI Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  Get detailed insights and improvement suggestions
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Upload className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">Multiple Formats</h3>
                <p className="text-sm text-muted-foreground">
                  Support for PDF, DOC, DOCX, and TXT files
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CVUpload;
