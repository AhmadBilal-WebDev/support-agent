import legalData from "../constants/legal-specialties.json";

export const useLegalSpecialties = () => {
  const { primarySpecialties, practiceAreaGroups } = legalData;

  const getAllPracticeAreas = () => {
    return Object.values(practiceAreaGroups).flat();
  };

  const getPracticeAreasBySpecialty = (specialty: string) => {
    return (
      practiceAreaGroups[specialty as keyof typeof practiceAreaGroups] || []
    );
  };

  const getFilteredPracticeAreas = (selectedPrimarySpecialty?: string) => {
    if (!selectedPrimarySpecialty) {
      return getAllPracticeAreas();
    }

    const primarySpecialtyAreas = getPracticeAreasBySpecialty(
      selectedPrimarySpecialty
    );
    const allAreas = getAllPracticeAreas();

    return allAreas.filter((area) => !primarySpecialtyAreas.includes(area));
  };

  return {
    primarySpecialties,
    practiceAreaGroups,
    getAllPracticeAreas,
    getPracticeAreasBySpecialty,
    getFilteredPracticeAreas,
  };
};

export default useLegalSpecialties;
