const express = require('express');
const router = express.Router();

const { 
    sequelize,
    RegionCity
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

module.exports = router;