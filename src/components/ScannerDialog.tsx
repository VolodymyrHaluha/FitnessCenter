
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Html5QrcodeScanner } from "html5-qrcode";
import { useFirestore, addDocumentNonBlocking } from "@/firebase";
import { collection, serverTimestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Camera, CameraOff, AlertCircle } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

interface ScannerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ScannerDialog({ open, onOpenChange }: ScannerDialogProps) {
  const { toast } = useToast();
  const db = useFirestore();
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (open) {
      // Check for camera permission first
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(() => {
          setHasCameraPermission(true);
          startScanner();
        })
        .catch((err) => {
          console.error("Camera error:", err);
          setHasCameraPermission(false);
        });
    } else {
      stopScanner();
    }

    return () => stopScanner();
  }, [open]);

  const startScanner = () => {
    if (!scannerRef.current) {
      scannerRef.current = new Html5QrcodeScanner(
        "qr-reader",
        { 
          fps: 10, 
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1.0
        },
        /* verbose= */ false
      );
    }

    scannerRef.current.render(
      async (decodedText) => {
        if (isProcessing) return;
        setIsProcessing(true);
        
        try {
          // Register visit in Firestore
          const visitsRef = collection(db, "clubVisits");
          addDocumentNonBlocking(visitsRef, {
            userId: decodedText,
            checkInTime: new Date().toISOString(),
            scannedCodeType: "QR",
            createdAt: serverTimestamp()
          });

          toast({
            title: "Успіх!",
            description: `Візит зареєстровано для: ${decodedText}`,
          });
          
          onOpenChange(false);
        } catch (error) {
          toast({
            variant: "destructive",
            title: "Помилка",
            description: "Не вдалося зареєструвати візит.",
          });
        } finally {
          setIsProcessing(false);
        }
      },
      (error) => {
        // Ignore noise in console
      }
    );
  };

  const stopScanner = () => {
    if (scannerRef.current) {
      scannerRef.current.clear().catch((error) => console.error("Failed to clear scanner", error));
      scannerRef.current = null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass border-none max-w-md bg-card/90 backdrop-blur-xl p-0 overflow-hidden">
        <div className="bg-primary h-1 w-full" />
        <div className="p-6 space-y-4">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black neon-text uppercase tracking-widest flex items-center gap-2">
              <Camera className="h-6 w-6" /> Сканування коду
            </DialogTitle>
            <DialogDescription className="text-muted-foreground font-medium">
              Наведіть камеру на QR-код або штрих-код відвідувача.
            </DialogDescription>
          </DialogHeader>

          <div className="relative aspect-square w-full bg-black/40 rounded-3xl overflow-hidden border-2 border-white/5 flex items-center justify-center">
            {hasCameraPermission === false ? (
              <div className="p-6 text-center space-y-4">
                <div className="bg-destructive/10 p-4 rounded-full w-fit mx-auto">
                  <CameraOff className="h-10 w-10 text-destructive" />
                </div>
                <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 text-white">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Доступ заборонено</AlertTitle>
                  <AlertDescription>
                    Будь ласка, дозвольте доступ до камери у налаштуваннях браузера.
                  </AlertDescription>
                </Alert>
              </div>
            ) : (
              <div id="qr-reader" className="w-full h-full" />
            )}
            
            {isProcessing && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-primary animate-in fade-in">
                <Loader2 className="h-12 w-12 animate-spin mb-4" />
                <span className="font-black uppercase tracking-widest text-sm">Обробка...</span>
              </div>
            )}
          </div>

          <Button 
            variant="ghost" 
            className="w-full text-muted-foreground hover:text-white font-bold"
            onClick={() => onOpenChange(false)}
          >
            СКАСУВАТИ
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
