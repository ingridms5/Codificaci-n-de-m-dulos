const convertToISO = (dateString:any):string => {
  if(!dateString) return '' 
  const date = new Date(dateString); 

  return date.toISOString();
};

export { convertToISO };

