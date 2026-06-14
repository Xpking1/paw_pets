import { CheckCircle } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CertificateImage } from "./CertificateImage";

export default async function CertificationPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--color-light-gray)] pt-32 pb-20 flex flex-col items-center justify-center">
        <div className="container mx-auto px-4 max-w-4xl flex flex-col items-center">
          
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 w-full text-center mb-8 border border-gray-100">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-dark-gray)] mb-4">
              Successfully Finished Training
            </h1>
            
            <p className="text-lg text-gray-600 mb-10">
              This certifies that the candidate has successfully completed the training and practical requirements at Healthy Paws Pet Clinic.
            </p>
            
            <CertificateImage id={resolvedParams.id} />
          </div>
          
          <a href="/" className="text-[var(--color-medical-blue)] font-semibold hover:underline bg-white px-6 py-3 rounded-full shadow-sm">
            &larr; Back to Home
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
