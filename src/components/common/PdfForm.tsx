"use client";
import { BASE_URL } from "@/api/base-url";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isConfirmedFormSuccess, redirectToThankYou } from "@/lib/thankYou";
import axios from "axios";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "@/lib/router-shim";
import { toast } from "sonner";

let referralCache: any = null;
let referralFetchPromise: any = null;

export default function PdfJoinDialog({
  course,
  buttonlabel,
  triggerClassName,
  buttonClassName,
  extraFormData = {},
  hideLocation = false,
  fieldOrder = "emailFirst",
  submitLabel = "Submit Now",
  successMessage,
}: any) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userName: "",
    userMobile: "",
    userEmail: "",
    userLocation: "",
    userMessage: "",
    referred_from: "",
    userType: course || "",
    userCourse: course || "",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
  });
  const [errors, setErrors] = useState<any>({});
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const utmSource = params.get("utm_source");
      if (utmSource) localStorage.setItem("utm_source", utmSource || "");
    const utmMedium = params.get("utm_medium");
      if (utmMedium) localStorage.setItem("utm_medium", utmMedium || "");
    const utmCampaign = params.get("utm_campaign");
      if (utmCampaign) localStorage.setItem("utm_campaign", utmCampaign || "");
    setFormData((prev: any) => ({
      ...prev,
      utm_source: localStorage.getItem("utm_source") || "",
      utm_medium: localStorage.getItem("utm_medium") || "",
      utm_campaign: localStorage.getItem("utm_campaign") || "",
    }));
  }, []);

  useEffect(() => {
    const loadReferral = async () => {
      if (referralCache) {
        return;
      }
      if (referralFetchPromise) {
        await referralFetchPromise;
        return;
      }

      referralFetchPromise = axios
        .get(`${BASE_URL}/api/fetch-webreffer`)
        .then((res: any) => {
          const data = res.data.data || [];
          referralCache = data;
          return data;
        })
        .catch((error: any) => {
          referralFetchPromise = null;
          console.error("Error fetching referral:", error);
          return [];
        });
    };

    loadReferral();
  }, []);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    let updatedValue = value;
    if (name === "userMobile") {
      updatedValue = value.replace(/\D/g, "").slice(0, 10);
    }
    setFormData({ ...formData, [name]: updatedValue });
    setErrors((prevErrors: any) => {
      const updatedErrors = { ...prevErrors };
      delete updatedErrors[name];
      return updatedErrors;
    });
  };

  const validate = () => {
    const newErrors: any = {};
    if (!formData.userName.trim()) newErrors.userName = "Full name is required";
    if (!formData.userMobile.trim())
      newErrors.userMobile = "Mobile number is required";
    if (!formData.userEmail.trim()) newErrors.userEmail = "Email is required";
    return newErrors;
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoader(true);
    try {
      const payload = {
        ...formData,
        ...extraFormData,
      };
      const res = await axios.post(
        `${BASE_URL}/api/create-webenquiry`,
        payload,
        { headers: { "Content-Type": "application/json" } },
      );
      if (isConfirmedFormSuccess(res)) {
        toast.success(
          successMessage ||
          res.data.msg ||
          "Brochure sent to your email successfully!",
        );
        setFormData({
          userName: "",
          userMobile: "",
          userEmail: "",
          userLocation: "",
          userMessage: "",
          referred_from: "",
          userType: course || "",
          userCourse: course || "",
          utm_source: "",
          utm_medium: "",
          utm_campaign: "",
        });
        redirectToThankYou(navigate);
      } else {
        toast.error(res.data.msg || "Something went wrong. Please try again.");
      }
    } catch (error: any) {
      toast.error(
        error.response?.data ||
        error.message ||
        "Something went wrong. Please try again.",
      );
    } finally {
      setLoader(false);
    }
  };

  const inputStyle = "focus:border-[#F76B25]";
  const triggerButtonClassName =
    buttonClassName ||
    "bg-[#F76B25] rounded-3xl text-white px-10 py-2.5 font-semibold hover:bg-[#92400E] transition-all cursor-pointer";
  const showPhoneBeforeEmail = fieldOrder === "phoneFirst";

  const nameField = (
    <div>
      <Label className="text-[#0F3652]">Name *</Label>
      <Input
        name="userName"
        value={formData.userName}
        onChange={handleChange}
        className={inputStyle}
      />
      {errors.userName && (
        <p className="text-red-500 text-xs mt-1">{errors.userName}</p>
      )}
    </div>
  );

  const emailField = (
    <div>
      <Label className="text-[#0F3652]">Email Address *</Label>
      <Input
        name="userEmail"
        type="email"
        value={formData.userEmail}
        onChange={handleChange}
        className={inputStyle}
      />
      {errors.userEmail && (
        <p className="text-red-500 text-xs mt-1">{errors.userEmail}</p>
      )}
    </div>
  );

  const phoneField = (
    <div>
      <Label className="text-[#0F3652]">Phone Number *</Label>
      <Input
        name="userMobile"
        type="tel"
        value={formData.userMobile}
        onChange={handleChange}
        className={inputStyle}
        maxLength={10}
      />
      {errors.userMobile && (
        <p className="text-red-500 text-xs mt-1">{errors.userMobile}</p>
      )}
    </div>
  );

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          className={`${triggerClassName || ""} ${triggerButtonClassName}`.trim()}
        >
          {buttonlabel || "More Info"}
        </Button>
      </DialogTrigger>

      <DialogContent
        className="
          fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
          w-[calc(100%-2rem)] sm:w-full sm:max-w-lg
          max-h-[90dvh]
          flex flex-col
          rounded-xl
          p-0
          z-999
          overflow-hidden
        "
      >
        {/* ── Fixed header (never scrolls away) ── */}
        <div className="relative shrink-0 px-4 pt-5 pb-3 sm:px-6 sm:pt-6">
          <DialogClose asChild>
            <button
              type="button"
              aria-label="Close dialog"
              className="absolute right-3 top-3 min-h-10 min-w-10 rounded-full p-1 text-slate-600 hover:bg-slate-100 hover:text-[#F3831C] cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3652]"
            >
              <X size={20} />
            </button>
          </DialogClose>
        </div>

        {/* ── Scrollable form body ── */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5">
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {nameField}
              {showPhoneBeforeEmail ? phoneField : emailField}
            </div>

            {showPhoneBeforeEmail ? emailField : phoneField}

            {!hideLocation && (
              <div className="grid grid-cols-1 sm:grid-cols-1 gap-3">
                <div>
                  <Label className="text-[#0F3652]">Location</Label>
                  <Input
                    name="userLocation"
                    value={formData.userLocation}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </div>
              </div>
            )}

            {/* Submit is inside the scroll area — always reachable by scrolling */}
            <Button
              type="submit"
              disabled={loader}
              className="w-full bg-[#0F3652] hover:bg-[#0c2c42] text-white py-2.5 rounded-none cursor-pointer mt-1"
            >
              {loader ? "Submitting..." : submitLabel}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
