const verifyProfessorAccess = (
  req,
  res
) => {

  const { accessCode } = req.body;

  if (
    accessCode !==
    process.env.PROFESSOR_ACCESS_CODE
  ) {
    return res.status(401).json({
      success: false,
      message: "Invalid Access Code"
    });
  }

  return res.json({
    success: true,
    message: "Access Granted"
  });

};

module.exports = {
  verifyProfessorAccess
};