import { useState, useEffect } from "react";
import { toast } from "sonner";

interface Education {
  degree: string;
  institution: string;
  year: string;
}

interface Award {
  title: string;
  description: string;
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  role: string;
  status: string;
  city: string;
  specialty: string;
  experience: string;
  consultationFee: string;
  lawyerAbout: string;
  practiceAreas: string[];
  languages: string[];
  education: Education[];
  awards: Award[];
}

const initialFormData: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  password: "",
  role: "USER",
  status: "ACTIVE",
  city: "",
  specialty: "",
  experience: "",
  consultationFee: "",
  lawyerAbout: "",
  practiceAreas: [],
  languages: [],
  education: [],
  awards: [],
};

export function useUserForm(user?: any, isOpen?: boolean) {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [newPracticeArea, setNewPracticeArea] = useState("");
  const [newLanguage, setNewLanguage] = useState("");

  const isEditMode = !!user;

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phoneNumber: user.phoneNumber || "",
        password: "",
        role: user.role || "USER",
        status: user.status || "ACTIVE",
        city: user.city || "",
        specialty: user.specialty || "",
        experience: user.experience?.toString() || "",
        consultationFee: user.consultationFee?.toString() || "",
        lawyerAbout: user.lawyerAbout || "",
        practiceAreas: user.practiceAreas || [],
        languages: user.languages || [],
        education: user.education || [],
        awards: user.awards || [],
      });
    } else {
      setFormData(initialFormData);
    }
  }, [user, isOpen]);

  const handleChange = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const addPracticeArea = (area: string) => {
    setFormData((prev) => ({
      ...prev,
      practiceAreas: [...prev.practiceAreas, area],
    }));
    setNewPracticeArea("");
  };

  const removePracticeArea = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      practiceAreas: prev.practiceAreas.filter((_, i) => i !== index),
    }));
  };

  const addLanguage = (lang: string) => {
    setFormData((prev) => ({
      ...prev,
      languages: [...prev.languages, lang],
    }));
    setNewLanguage("");
  };

  const removeLanguage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      languages: prev.languages.filter((_, i) => i !== index),
    }));
  };

  const addEducation = () => {
    setFormData((prev) => ({
      ...prev,
      education: [...prev.education, { degree: "", institution: "", year: "" }],
    }));
  };

  const updateEducation = (index: number, field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      education: prev.education.map((edu, i) =>
        i === index ? { ...edu, [field]: value } : edu
      ),
    }));
  };

  const removeEducation = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  };

  const addAward = () => {
    setFormData((prev) => ({
      ...prev,
      awards: [...prev.awards, { title: "", description: "" }],
    }));
  };

  const updateAward = (index: number, field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      awards: prev.awards.map((award, i) =>
        i === index ? { ...award, [field]: value } : award
      ),
    }));
  };

  const removeAward = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      awards: prev.awards.filter((_, i) => i !== index),
    }));
  };

  const validateForm = (): boolean => {
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      toast.error("First name and last name are required");
      return false;
    }

    if (!formData.email.trim()) {
      toast.error("Email is required");
      return false;
    }

    if (!isEditMode && !formData.password) {
      toast.error("Password is required for new users");
      return false;
    }

    return true;
  };

  const prepareFormData = () => {
    const userData: any = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      role: formData.role,
      status: formData.status,
      city: formData.city,
    };

    if (!isEditMode || formData.password) {
      userData.password = formData.password;
    }

    if (formData.role === "LAWYER") {
      userData.specialty = formData.specialty;
      userData.experience = formData.experience
        ? parseInt(formData.experience)
        : undefined;
      userData.consultationFee = formData.consultationFee
        ? parseInt(formData.consultationFee)
        : undefined;
      userData.lawyerAbout = formData.lawyerAbout;
      userData.practiceAreas = formData.practiceAreas;
      userData.languages = formData.languages;
      userData.education = formData.education.filter(
        (edu) => edu.degree && edu.institution
      );
      userData.awards = formData.awards.filter((award) => award.title);
    }

    return userData;
  };

  return {
    formData,
    isEditMode,
    handleChange,
    newPracticeArea,
    setNewPracticeArea,
    addPracticeArea,
    removePracticeArea,
    newLanguage,
    setNewLanguage,
    addLanguage,
    removeLanguage,
    addEducation,
    updateEducation,
    removeEducation,
    addAward,
    updateAward,
    removeAward,
    validateForm,
    prepareFormData,
  };
}
