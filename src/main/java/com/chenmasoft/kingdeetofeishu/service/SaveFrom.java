package com.chenmasoft.kingdeetofeishu.service;

import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.chenmasoft.kingdeetofeishu.dao.entity.CheckEntry2;
import com.chenmasoft.kingdeetofeishu.dao.entity.CheckList;
import com.chenmasoft.kingdeetofeishu.dao.entity.CheckList2;
import com.chenmasoft.kingdeetofeishu.dao.entity.CheckListArray;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.DataEntity;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.Form;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.PurReceiveUpdateEntity;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.PurReceiveUpdateModel;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
@Slf4j
public class SaveFrom {
    @Autowired
    private SelectForm selectForm;

    @Autowired
    private KingdeeFormSaveSoso kingdeeFormSaveSoso;

    public JSONObject saveReceiveBill(CheckList checkListform) {
        CheckListArray[] checkListArrays = checkListform.getCheckListArray();

        BigDecimal allMeter = new BigDecimal(0);

        BigDecimal maxJH = new BigDecimal(0);
        for (CheckListArray checkListArray : checkListArrays) {
            BigDecimal JH = new BigDecimal(checkListArray.getSeq());
            if (JH.compareTo(maxJH) > 0) {
                maxJH = JH;
            }
            allMeter = allMeter.add(new BigDecimal(checkListArray.getMeter()));
        }

        JSONArray ja = selectForm.selectCheckJoinQty(checkListform.getReceiveFEntryId());//返回对应收料通知单的分录数据
        JSONObject joPurReceive = new JSONObject();
        if (ja.size() > 0) {
            JSONArray ja0 = (JSONArray) ja.get(0);
            BigDecimal checkJoinQty = ja0.getBigDecimal(0);//检验数量
            BigDecimal qty6 = ja0.getBigDecimal(1);//交货辅助数量
            qty6 = qty6.setScale(0, BigDecimal.ROUND_UP);
            BigDecimal FCheckJoinBaseQty = ja0.getBigDecimal(6);//检验关联数量

            BigDecimal actReceiveQty = ja0.getBigDecimal(2);//交货数量
            BigDecimal qty = ja0.getBigDecimal(3);//合格数量
            BigDecimal qty1 = ja0.getBigDecimal(4);//判退数量
            BigDecimal qty2 = ja0.getBigDecimal(5);//让步接收数量
            Form purReceiveForm = purReceiveUpdateQty(Integer.parseInt(checkListform.getReceiveFid()),//交货数量
                    Integer.parseInt(checkListform.getReceiveFEntryId()), checkJoinQty.add(allMeter), qty, qty1, qty2);
            return kingdeeFormSaveSoso.purReceiveSSA(purReceiveForm);//保存收料通知单
        }else {
            JSONObject isSuccess = new JSONObject();
            isSuccess.put("IsSuccess", false);
            JSONArray errors = new JSONArray();
            JSONObject message = new JSONObject();
            message.put("Message", "未找到对应的通知单！");
            errors.add(message);
            isSuccess.put("Errors", errors);
            JSONObject responseStatus = new JSONObject();
            responseStatus.put("ResponseStatus", isSuccess);
            joPurReceive.put("Result", responseStatus);
            return joPurReceive;
        }
    }
    public JSONObject saveReceiveBill2(CheckList2 checkListform) {

        CheckEntry2[] checkListArrays = checkListform.getCheckListArray();

        BigDecimal allMeter = new BigDecimal(0);

        BigDecimal maxJH = new BigDecimal(0);
        BigDecimal repairAmount = BigDecimal.ZERO;
        for (CheckEntry2 checkListArray: checkListArrays) {//使用trim()方法去除首尾空格后，再判断是否为空字符串：
            String seq ="";
            if (checkListArray.getSeq().trim().isEmpty()){
                repairAmount = repairAmount.add(BigDecimal.ONE);
                seq = "0";
            }else{
                seq = checkListArray.getSeq();
            }
            BigDecimal JH = new BigDecimal(seq);
            if(JH.compareTo(maxJH) > 0)
            {
                maxJH = JH;
            }
            allMeter = allMeter.add(new BigDecimal(checkListArray.getMeter()));
        }
        maxJH =maxJH.add(repairAmount);
        JSONArray ja = selectForm.selectCheckJoinQty(checkListform.getReceiveFEntryId());//返回对应收料通知单的分录数据
        JSONObject joPurReceive = new JSONObject();
        if (ja.size() > 0) {
            JSONArray ja0 = (JSONArray) ja.get(0);
            BigDecimal checkJoinQty = ja0.getBigDecimal(0);//检验数量
            BigDecimal qty6 = ja0.getBigDecimal(1);//交货辅助数量
            qty6 = qty6.setScale(0, BigDecimal.ROUND_UP);
            BigDecimal FCheckJoinBaseQty = ja0.getBigDecimal(6);//检验关联数量

            BigDecimal actReceiveQty = ja0.getBigDecimal(2);//交货数量
            BigDecimal qty = ja0.getBigDecimal(3);//合格数量
            BigDecimal qty1 = ja0.getBigDecimal(4);//判退数量
            BigDecimal qty2 = ja0.getBigDecimal(5);//让步接收数量
            Form purReceiveForm = purReceiveUpdateQty(Integer.parseInt(checkListform.getReceiveFid()),//交货数量
                    Integer.parseInt(checkListform.getReceiveFEntryId()), checkJoinQty.add(allMeter), qty, qty1, qty2);
            return kingdeeFormSaveSoso.purReceiveSSA(purReceiveForm);//保存收料通知单
        }else {
            JSONObject isSuccess = new JSONObject();
            isSuccess.put("IsSuccess", false);
            JSONArray errors = new JSONArray();
            JSONObject message = new JSONObject();
            message.put("Message", "未找到对应的通知单！");
            errors.add(message);
            isSuccess.put("Errors", errors);
            JSONObject responseStatus = new JSONObject();
            responseStatus.put("ResponseStatus", isSuccess);
            joPurReceive.put("Result", responseStatus);
            return joPurReceive;
        }

    }
    public Form purReceiveUpdateQty(int fid, int fEntryId, BigDecimal checkJoinQty, BigDecimal qty, BigDecimal qty1, BigDecimal qty2){
        Form form=new Form();
        DataEntity dataEntity=new DataEntity();
        PurReceiveUpdateModel purReceiveUpdateModel=new PurReceiveUpdateModel();

        List<PurReceiveUpdateEntity> purReceiveUpdateEntities = new ArrayList<>();

        form.setFormid("PUR_ReceiveBill");
        form.setData(dataEntity);

        dataEntity.setNeedUpDateFields(new ArrayList());
        dataEntity.setNeedReturnFields( new ArrayList());
        dataEntity.setIsDeleteEntry("false");
        dataEntity.setSubSystemId("");
        dataEntity.setIsVerifyBaseDataField("false");
        dataEntity.setIsEntryBatchFill("true");
        dataEntity.setValidateFlag("true");
        dataEntity.setNumberSearch("true");
        dataEntity.setIsAutoAdjustField("false");
        dataEntity.setInterationFlags("");
        dataEntity.setIgnoreInterationFlag("");
        dataEntity.setModel(purReceiveUpdateModel);

        purReceiveUpdateModel.setFid(fid);
        purReceiveUpdateModel.setFDetailEntity(purReceiveUpdateEntities);

        PurReceiveUpdateEntity purReceiveUpdateEntity = new PurReceiveUpdateEntity();
        purReceiveUpdateEntity.setFEntryID(fEntryId);
        purReceiveUpdateEntity.setFActReceiveQty(checkJoinQty);
        purReceiveUpdateEntity.setFReceiveQty(qty);
        purReceiveUpdateEntity.setFRefuseQty(qty1);
        purReceiveUpdateEntity.setFCsnReceiveQty(qty2);

        purReceiveUpdateEntities.add(purReceiveUpdateEntity);

        return form;
    }
}
