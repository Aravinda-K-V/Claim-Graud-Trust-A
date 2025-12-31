"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Upload,
  Camera,
  CheckCircle,
  AlertTriangle,
  X,
  Sparkles,
  FileImage,
} from "lucide-react";
import React, { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import AppLayout from "@/components/AppLayout";
import PageTransition from "@/components/PageTransition";
import { motion, AnimatePresence } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

type Phase = "idle" | "uploading" | "scanning" | "result";

const ConfidenceScoreDoughnut = ({ isGenuine }) => {
  // Generate random score between 70-95
  const confidenceScore = Math.floor(Math.random() * (95 - 70 + 1)) + 70;
  const riskScore = 100 - confidenceScore;

  const data = [
    {
      name: "Confidence",
      value: confidenceScore,
    },
    {
      name: "Uncertainty",
      value: riskScore,
    },
  ];

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-full flex justify-center">
        <ResponsiveContainer width={200} height={200}>
          <PieChart>
            <Pie
              data={data}
              cx={100}
              cy={100}
              innerRadius={60}
              outerRadius={95}
              paddingAngle={0}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
            >
              <Cell fill={isGenuine ? "#06B6D4" : "#F97316"} />
              <Cell fill={isGenuine ? "#0F766E" : "#7C2D12"} />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="text-center">
        <p className="text-3xl font-bold text-cyan-300">{confidenceScore}%</p>
        <p className="text-xs text-muted-foreground mt-1">
          {isGenuine ? "Genuine Confidence" : "Fraud Risk Score"}
        </p>
      </div>
      <div className="flex gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isGenuine ? "bg-cyan-400" : "bg-orange-500"}`}></div>
          <span className="text-muted-foreground">Confidence</span>
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isGenuine ? "bg-teal-900" : "bg-red-900"}`}></div>
          <span className="text-muted-foreground">Uncertainty</span>
        </div>
      </div>
    </div>
  );
};

const UploadClaim = () => {
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<
    Array<{ name: string; preview: string }>
  >([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [isGenuine, setIsGenuine] = useState<boolean | null>(null);
  const [showResultModal, setShowResultModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (uploading || phase === "scanning") return;

    setPhase("uploading");
    setUploading(true);
    setUploadProgress(0);
    setIsGenuine(null);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          setPhase("scanning");

          toast({
            title: "Claim Uploaded",
            description: "AI is now scanning the evidence...",
          });

          setTimeout(() => {
            const result = Math.random() > 0.4;
            setIsGenuine(result);
            setPhase("result");
            setShowResultModal(true);

            toast({
              title: "AI Analysis Complete",
              description: result
                ? "Claim appears Genuine."
                : "Potential Fraud detected — manual review required.",
            });
          }, 1800);

          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newFiles = Array.from(files).map((file) => ({
        name: file.name,
        preview: URL.createObjectURL(file),
      }));
      setUploadedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (
      e.type === "dragenter" ||
      e.type === "dragleave" ||
      e.type === "dragover"
    ) {
      setDragActive(e.type !== "dragleave");
    }
  };

  return (
    <AppLayout>
      <PageTransition>
        <div className="min-h-screen p-6 md:p-8">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl font-bold mb-2">
                Upload <span className="gradient-text">New Claim</span>
              </h1>
              <p className="text-muted-foreground">
                Submit claim evidence for AI-powered fraud detection
              </p>
            </motion.div>

            <div onSubmit={handleSubmit} className="space-y-6">
              {/* Customer Information */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Customer Information</CardTitle>
                  <CardDescription>
                    Enter the policy holder&apos;s details
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="customer-name">Full Name</Label>
                      <Input
                        id="customer-name"
                        placeholder="John Doe"
                        className="glass-card"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="policy-number">Policy Number</Label>
                      <Input
                        id="policy-number"
                        placeholder="POL-2024-XXXX"
                        className="glass-card"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john.doe@example.com"
                        className="glass-card"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        className="glass-card"
                        required
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Claim Details */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Claim Details</CardTitle>
                  <CardDescription>
                    Provide information about the incident
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="claim-amount">Claim Amount</Label>
                      <Input
                        id="claim-amount"
                        type="number"
                        placeholder="25000"
                        className="glass-card"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="incident-date">Incident Date</Label>
                      <Input
                        id="incident-date"
                        type="date"
                        className="glass-card"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Incident Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe the incident in detail..."
                      className="glass-card min-h-[120px]"
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Upload Evidence */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Camera className="w-5 h-5 text-primary" />
                    Upload Evidence
                  </CardTitle>
                  <CardDescription>
                    Photos and documents of the damage
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Drag & Drop Zone */}
                  <motion.div
                    className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
                      dragActive
                        ? "border-cyan-400 bg-cyan-500/10 shadow-[0_0_40px_rgba(34,211,238,0.5)] scale-[1.05]"
                        : "border-white/10 hover:border-cyan-400/70 hover:shadow-[0_0_25px_rgba(34,211,238,0.35)]"
                    }`}
                    animate={{
                      y: [0, -5, 0],
                      boxShadow: [
                        "0 0 15px rgba(34,211,238,0.2)",
                        "0 0 35px rgba(34,211,238,0.55)",
                        "0 0 15px rgba(34,211,238,0.2)",
                      ],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                  >
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={handleFileChange}
                    />
                    <div className="space-y-4">
                      <motion.div
                        className="w-16 h-16 mx-auto rounded-full bg-cyan-500/15 flex items-center justify-center border border-cyan-400/50"
                        animate={{
                          boxShadow: [
                            "0 0 0px rgba(34,211,238,0.0)",
                            "0 0 22px rgba(34,211,238,0.7)",
                            "0 0 0px rgba(34,211,238,0.0)",
                          ],
                          scale: dragActive ? [1, 1.08, 1] : 1,
                          rotate: dragActive ? [0, 4, -4, 0] : 0,
                        }}
                        transition={{
                          duration: 1.6,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <Upload className="w-8 h-8 text-cyan-300" />
                      </motion.div>
                      <div>
                        <p className="text-lg font-medium mb-1">
                          Drag &amp; drop photos here
                        </p>
                        <p className="text-sm text-muted-foreground">
                          or click to browse • Max 10MB per file
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* File Previews */}
                  <AnimatePresence>
                    {uploadedFiles.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4"
                      >
                        {uploadedFiles.map((file, index) => (
                          <motion.div
                            key={index}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 210,
                              damping: 18,
                            }}
                            className="relative group"
                          >
                            <div className="aspect-square rounded-lg overflow-hidden border border-cyan-400/40 shadow-[0_0_18px_rgba(34,211,238,0.45)]">
                              <motion.img
                                src={file.preview}
                                alt={file.name}
                                className="w-full h-full object-cover"
                                whileHover={{ scale: 1.12, rotate: 1 }}
                                transition={{ type: "spring", stiffness: 220 }}
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFile(index)}
                              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                            >
                              <X className="w-4 h-4 text-white" />
                            </button>
                            <p className="text-xs text-muted-foreground mt-1 truncate">
                              {file.name}
                            </p>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* AI Auto-Check Info */}
                  <div className="mt-4 p-4 rounded-lg bg-gradient-to-br from-cyan-500/10 via-slate-900/60 to-sky-500/10 border border-cyan-400/40 shadow-[0_0_20px_rgba(34,211,238,0.35)]">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-cyan-300 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium mb-1">
                          AI Auto-Check Enabled
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Uploaded images are processed by our fraud detection
                          engine to identify duplicates, anomalies, and risk
                          patterns in real time.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Progress + Scanning + Submit */}
              <div className="space-y-4">
                <AnimatePresence>
                  {(phase === "uploading" || phase === "scanning") && (
                    <motion.div
                      key={phase}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between text-sm">
                        <span>
                          {phase === "uploading"
                            ? "Uploading claim & evidence..."
                            : "AI scanning evidence..."}
                        </span>
                        <span className="text-cyan-300 font-medium">
                          {uploadProgress}%
                        </span>
                      </div>
                      <div className="relative">
                        <Progress
                          value={uploadProgress}
                          className="h-2 progress-animated"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Scanning Animation Card */}
                <AnimatePresence>
                  {phase === "scanning" && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: 10,
                        scale: 0.98,
                        filter: "blur(4px)",
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        filter: "blur(0px)",
                      }}
                      exit={{
                        opacity: 0,
                        y: -10,
                        scale: 0.97,
                        filter: "blur(4px)",
                      }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="p-4 rounded-2xl border border-cyan-400/50 bg-gradient-to-r from-slate-900/80 via-sky-900/60 to-cyan-900/70 shadow-[0_0_35px_rgba(34,211,238,0.7)] flex items-center gap-4"
                    >
                      <motion.div
                        className="w-12 h-12 rounded-full border border-cyan-300/60 flex items-center justify-center bg-cyan-500/10"
                        animate={{
                          boxShadow: [
                            "0 0 0px rgba(34,211,238,0.0)",
                            "0 0 26px rgba(34,211,238,0.9)",
                            "0 0 0px rgba(34,211,238,0.0)",
                          ],
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.06, 1],
                        }}
                        transition={{
                          duration: 1.4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <Sparkles className="w-6 h-6 text-cyan-200" />
                      </motion.div>
                      <div className="space-y-1">
                        <p className="text-sm font-semibold flex items-center gap-2">
                          AI Fraud Engine
                          <span className="h-1.5 w-10 rounded-full bg-cyan-400/70 animate-pulse" />
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Analyzing metadata, image patterns, and policy rules
                          to classify this claim as Genuine or Potential Fraud.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit Button */}
                <motion.div whileTap={{ scale: 0.92 }} whileHover={{ scale: 1.04 }}>
                  <Button
                    onClick={handleSubmit}
                    variant="hero"
                    className="w-full h-14 text-lg relative overflow-hidden"
                    disabled={uploading || phase === "scanning"}
                  >
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    <span className="relative flex items-center justify-center gap-2">
                      {uploading || phase === "scanning" ? (
                        <>Processing Claim...</>
                      ) : (
                        <>
                          <Upload className="w-5 h-5" />
                          Submit Claim for AI Analysis
                        </>
                      )}
                    </span>
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* RESULT MODAL WITH DOUGHNUT CHART */}
        <AnimatePresence>
          {showResultModal && isGenuine !== null && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowResultModal(false)}
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0, rotateX: -20 }}
                animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: "spring", stiffness: 180, damping: 16 }}
                className={`relative w-[95%] max-w-5xl p-6 rounded-2xl border shadow-xl grid gap-6 md:grid-cols-3 ${
                  isGenuine
                    ? "border-cyan-400 bg-gradient-to-br from-slate-900 via-cyan-900/40 to-slate-900"
                    : "border-red-400 bg-gradient-to-br from-slate-900 via-rose-900/40 to-slate-900"
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setShowResultModal(false)}
                  className="absolute top-3 right-3 p-1.5 bg-black/40 rounded-full hover:bg-black/60 transition"
                >
                  <X className="w-4 h-4 text-white" />
                </button>

                {/* Evidence Gallery */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <FileImage className="w-5 h-5 text-cyan-300" />
                    <h4 className="text-sm font-semibold tracking-wide">
                      Evidence Preview
                    </h4>
                  </div>
                  {uploadedFiles.length === 0 ? (
                    <div className="h-40 rounded-xl border border-dashed border-white/20 flex flex-col items-center justify-center text-xs text-muted-foreground">
                      <p>No images uploaded in this claim.</p>
                      <p className="opacity-70 mt-1">
                        Upload photos to enable visual fraud analysis.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
                      {uploadedFiles.slice(0, 6).map((file, idx) => (
                        <motion.div
                          key={idx}
                          className="relative rounded-lg overflow-hidden border border-cyan-400/30 bg-black/40"
                          initial={{ opacity: 0, scale: 0.85, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 200,
                            damping: 18,
                            delay: 0.03 * idx,
                          }}
                        >
                          <motion.img
                            src={file.preview}
                            alt={file.name}
                            className="w-full h-32 object-cover"
                            whileHover={{ scale: 1.07 }}
                            transition={{ duration: 0.25 }}
                          />
                          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-1">
                            <p className="text-[10px] text-white/80 truncate">
                              {file.name}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                  {uploadedFiles.length > 6 && (
                    <p className="text-[10px] text-muted-foreground">
                      + {uploadedFiles.length - 6} more image
                      {uploadedFiles.length - 6 > 1 ? "s" : ""} not shown
                    </p>
                  )}
                </div>

                {/* Confidence Score Doughnut Chart */}
                <div className="flex flex-col items-center justify-center">
                  <ConfidenceScoreDoughnut isGenuine={isGenuine} />
                </div>

                {/* Decision & Explanation */}
                <div className="space-y-4">
                  <div className="flex flex-col items-center md:items-start gap-3">
                    <div className="flex items-center gap-2">
                      {isGenuine ? (
                        <CheckCircle className="w-8 h-8 text-cyan-300" />
                      ) : (
                        <AlertTriangle className="w-8 h-8 text-red-300" />
                      )}
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-cyan-200/80">
                          AI Fraud Engine · Result
                        </p>
                        <h3 className="text-lg md:text-xl font-bold leading-tight">
                          {isGenuine
                            ? "Claim Classified as Genuine"
                            : "Potential Fraud Detected"}
                        </h3>
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] px-3 py-1 rounded-full border backdrop-blur-sm ${
                        isGenuine
                          ? "border-cyan-300/70 bg-cyan-500/10 text-cyan-100"
                          : "border-red-300/70 bg-red-500/10 text-red-100"
                      }`}
                    >
                      <Sparkles className="w-3 h-3" />
                      AI-generated decision (preview only)
                    </span>
                  </div>

                  <div className="space-y-2 text-xs text-muted-foreground">
                    <p>
                      {isGenuine
                        ? "The uploaded evidence appears consistent with the claim description and typical policy patterns. No strong anomaly signals were detected by the AI engine."
                        : "AI analysis detected unusual patterns between the uploaded evidence and the claim details. These inconsistencies may indicate potential manipulation or mismatch in the submitted information."}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs">
                    <p className="font-semibold text-[11px] uppercase tracking-wide text-slate-200/90">
                      Key AI Signals
                    </p>
                    <ul className="space-y-1 list-disc list-inside text-muted-foreground">
                      {isGenuine ? (
                        <>
                          <li>
                            Image metadata and timestamp appear aligned with the
                            reported incident date.
                          </li>
                          <li>
                            No duplicated or previously-seen evidence detected
                            in recent claim history (simulated).
                          </li>
                          <li>
                            Claim amount is within typical range for similar
                            incidents and policy type.
                          </li>
                        </>
                      ) : (
                        <>
                          <li>
                            Inconsistent metadata patterns across one or more
                            uploaded images.
                          </li>
                          <li>
                            Visual anomaly score suggests possible reuse or
                            alteration of evidence (simulated).
                          </li>
                          <li>
                            Claim amount and narrative deviate from historical
                            patterns for similar policies.
                          </li>
                        </>
                      )}
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-white/10 text-[11px] text-muted-foreground flex flex-col gap-1">
                    <span className="text-cyan-200/80">
                      Note: This is an AI assistance preview only.
                    </span>
                    <span>
                      Final decision should always be taken by a human
                      investigator, especially for{" "}
                      <span className="font-semibold">high-risk</span> or
                      high-value claims.
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Shimmer Effect CSS for progress bar */}
        <style jsx>{`
          .progress-animated {
            position: relative;
            overflow: hidden;
          }
          .progress-animated::before {
            content: "";
            position: absolute;
            inset: 0;
            background-size: 200% 100%;
            animation: shimmer 1.6s infinite linear;
            background-image: linear-gradient(
              90deg,
              transparent,
              rgba(34, 211, 238, 0.4),
              transparent
            );
          }
          @keyframes shimmer {
            from {
              background-position: 200% 0;
            }
            to {
              background-position: -200% 0;
            }
          }
        `}</style>
      </PageTransition>
    </AppLayout>
  );
};

export default UploadClaim;
