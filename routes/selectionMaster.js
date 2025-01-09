const express = require('express');
const router = express.Router();

const { 
    sequelize,
    RegionCity,
    JobType,
    CompanySize,
    SalaryRange,
    JobSector,
    Skills
  } = require('../db_connection')


  /* POST candidate Dashboard. */
router.post('/saveLocationMaster', async(req, res, next) => {
    try{
    const transaction = await sequelize.transaction();
   await RegionCity.bulkCreate(req.body)
   await transaction.commit();
    res.status(200).json({ success: true, message: ' Save Successfully.', stage: 'updated' });
    }
    catch(e){
        res.status(400).json(e);  
    }
});

  /* POST candidate Dashboard. */
  router.post('/saveJobTypeMaster', async(req, res, next) => {
    try{
    const transaction = await sequelize.transaction();
   await JobType.bulkCreate(req.body)
   await transaction.commit();
    res.status(200).json({ success: true, message: ' Save Successfully.', stage: 'updated' });
    }
    catch(e){
        res.status(400).json(e);  
    }
});

  /* POST candidate Dashboard. */
  router.post('/saveCompanySizeMaster', async(req, res, next) => {
    try{
    const transaction = await sequelize.transaction();
   await CompanySize.bulkCreate(req.body)
   await transaction.commit();
    res.status(200).json({ success: true, message: ' Save Successfully.', stage: 'updated' });
    }
    catch(e){
        res.status(400).json(e);  
    }
});

/* POST candidate Dashboard. */
router.post('/saveSalaryRangeMaster', async(req, res, next) => {
    try{
    const transaction = await sequelize.transaction();
   await SalaryRange.bulkCreate(req.body)
   await transaction.commit();
    res.status(200).json({ success: true, message: ' Save Successfully.', stage: 'updated' });
    }
    catch(e){
        res.status(400).json(e);  
    }
});

/* POST candidate Dashboard. */
router.post('/saveJobSectorMaster', async(req, res, next) => {
    try{
        console.log("req.body",req.body)
        req.body.forEach(data=>{
            data.subsectors = JSON.stringify(data.subsectors)
        })
    const transaction = await sequelize.transaction();
   await JobSector.bulkCreate(req.body)
   await transaction.commit();
    res.status(200).json({ success: true, message: ' Save Successfully.', stage: 'updated' });
    }
    catch(e){
        res.status(400).json(e);  
    }
});

/* POST candidate Dashboard. */
router.post('/saveSkillsMaster', async(req, res, next) => {
    try{
        console.log("req.body",req.body)
        req.body.forEach(data=>{
            data.subsectors = JSON.stringify(data.subsectors)
        })
    const transaction = await sequelize.transaction();
   await Skills.bulkCreate(req.body)
   await transaction.commit();
    res.status(200).json({ success: true, message: ' Save Successfully.', stage: 'updated' });
    }
    catch(e){
        res.status(400).json(e);  
    }
});

router.get('/getMasterData',async(req, res, next) => {
    const {reasonCity,
        jobType,
        companySize,
        salaryRang,
        jobSector,
        skills} = req.query

    const masterData = {}
    if(reasonCity){
        const reasonCityData = await RegionCity.findAll({attributes: ['region', 'city']})
        masterData['reasonCity'] = reasonCityData
    }
  if(jobType){
    const jobTypeData = await JobType.findAll({attributes: ['jobType']})
    masterData['jobType'] = jobTypeData
  }

  if(companySize){
    const companySizeData = await CompanySize.findAll({attributes: ['companySize']})
    masterData['companySize'] = companySizeData
  }
  if(salaryRang){
    const salaryRangData = await  SalaryRange.findAll({attributes: ['salaryRange']})
    masterData['salaryRang'] = salaryRangData
  }
  if(jobSector){
    const jobSectorData = await JobSector.findAll({attributes: ['sector', 'subsectors']})
    masterData['jobSector'] = jobSectorData
  }
  if(skills){
    const skillsData = await Skills.findAll({attributes: ['sector', 'subsectors']})
    masterData['skills'] = skillsData
  }
   
   

   res.status(200).json({ success: true, masters: masterData });
})

module.exports = router;