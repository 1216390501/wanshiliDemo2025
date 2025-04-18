package com.chenmasoft.kingdeetofeishu.service;
import java.math.BigDecimal;

import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.chenmasoft.kingdeetofeishu.dao.entity.*;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.*;

import java.text.SimpleDateFormat;
import java.util.*;


import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.thymeleaf.util.StringUtils;

@Service
@Slf4j
public class CreatForm {

    @Autowired
    private SelectForm selectForm;
    @Autowired
    private SaveTokingdee saveTokingdee;
    @Autowired
    private KingdeeFormSaveSoso kingdeeFormSaveSoso;
    private static final Map<String, String> fNumberMap = new HashMap<>();

    static {
        fNumberMap.put("断经/断纬", "QXYY000001_SYS");
        fNumberMap.put("亮丝", "QXYY000002_SYS");
        fNumberMap.put("粗经/粗纬", "QXYY000003_SYS");
        fNumberMap.put("脱针/针进", "QXYY000004_SYS");
        fNumberMap.put("勾丝", "QXYY000005_SYS");
        fNumberMap.put("色花", "QXYY000006_SYS");
        fNumberMap.put("色渍/色点", "QXYY000007_SYS");
        fNumberMap.put("色档", "QXYY000008_SYS");
        fNumberMap.put("皱痕", "QXYY000009_SYS");
        fNumberMap.put("横档", "QXYY000010_SYS");
        fNumberMap.put("擦伤", "QXYY000011_SYS");
        fNumberMap.put("粗节", "QXYY000012_SYS");
        fNumberMap.put("碎糙", "QXYY000013_SYS");
        fNumberMap.put("污渍", "QXYY000014_SYS");
        fNumberMap.put("水渍", "QXYY000015_SYS");
        fNumberMap.put("破洞", "QXYY000016_SYS");
        fNumberMap.put("破边", "QXYY000017_SYS");
        fNumberMap.put("纰裂", "QXYY000018_SYS");
        fNumberMap.put("杂丝", "QXYY000019_SYS");
        fNumberMap.put("其他", "QXYY000020_SYS");
        fNumberMap.put("色不符", "QXYY000021_SYS");
        fNumberMap.put("线头印", "QXYY000022_SYS");
        fNumberMap.put("浆斑", "QXYY000023_SYS");
        fNumberMap.put("滴墨", "QXYY000024_SYS");
        fNumberMap.put("喷印水渍", "QXYY000025_SYS");
        fNumberMap.put("抽丝", "QXYY000026_SYS");
        fNumberMap.put("白绉印", "QXYY000027_SYS");
        fNumberMap.put("堵头", "QXYY000028_SYS");
        fNumberMap.put("PASS/步进", "QXYY000029_SYS");
        fNumberMap.put("停车档", "QXYY000030_SYS");
        fNumberMap.put("错位", "QXYY000031_SYS");
        fNumberMap.put("后道水渍", "QXYY000032_SYS");
        fNumberMap.put("擦伤/灰伤", "QXYY000033_SYS");
        fNumberMap.put("色不匀", "QXYY000034_SYS");
        fNumberMap.put("风孔印", "QXYY000035_SYS");
        fNumberMap.put("宽急经", "QXYY000036_SYS");
        fNumberMap.put("结子", "QXYY000037_SYS");
        fNumberMap.put("接版印", "QXYY000038_SYS");
        fNumberMap.put("粗细茎", "QXYY000039_SYS");
        fNumberMap.put("深浅档", "QXYY000040_SYS");
        fNumberMap.put("导带印", "QXYY000041_SYS");
        fNumberMap.put("塞牢", "QXYY000042_SYS");
        fNumberMap.put("白点", "QXYY000043_SYS");
        fNumberMap.put("上浆皱印", "QXYY000044_SYS");
        fNumberMap.put("后道皱印", "QXYY000045_SYS");
        fNumberMap.put("喷印沾色", "QXYY000046_SYS");
        fNumberMap.put("后道沾色", "QXYY000047_SYS");
        fNumberMap.put("油丝", "QXYY000048");
//        fNumberMap.put("白点", "QXYY000049");
        fNumberMap.put("灰伤", "QXYY000050");
        fNumberMap.put("翻丝", "QXYY000051");
        fNumberMap.put("擦喷头", "QXYY000052");
        fNumberMap.put("弯曲", "QXYY000053");
        fNumberMap.put("吊角", "QXYY000054");
        fNumberMap.put("划印", "QXYY000055");
        fNumberMap.put("碎绉", "QXYY000056");

    }



    ///////////////////////////////////////////////////////////////////////////////////////////
    public  Form barCode(BarCodeForm code){

        Form form=new Form();
        DataEntity  dataEntity=new DataEntity();


        form.setFormid("BD_BarCodeMainFile");
        form.setData(dataEntity);

        dataEntity.setNeedUpDateFields(new ArrayList());
        dataEntity.setNeedReturnFields( new ArrayList());
        dataEntity.setIsDeleteEntry("true");
        dataEntity.setSubSystemId("");
        dataEntity.setIsVerifyBaseDataField("false");
        dataEntity.setIsEntryBatchFill("true");
        dataEntity.setValidateFlag("true");
        dataEntity.setNumberSearch("true");
        dataEntity.setIsAutoAdjustField("false");
        dataEntity.setInterationFlags("");
        dataEntity.setIgnoreInterationFlag("");


        JSONArray barCodeResult = selectForm.selectBarCodeId(code.getBarCode());
        if(barCodeResult.size() > 0) {
            BarCodeModel barCodeModel=new BarCodeModel();
            dataEntity.setModel(barCodeModel);

            form.setFormid("BD_BarCodeMainFile");
            form.setData(dataEntity);

            //dataEntity.setNeedUpDateFields(new ArrayList<String>(Arrays.asList("FMaterialId","FAuxPropId","FQty","F_CDZF","F_JH")));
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
            JSONArray ja0 = (JSONArray) barCodeResult.get(0);

            BigDecimal fid = ja0.getBigDecimal(0);
            barCodeModel.setFCreateOrgId(new HashMap<String, String>() {{
                put("FNumber", code.getOrgNumber()== null ? "" : code.getOrgNumber());
            }});//创建组织

            barCodeModel.setFId(fid.longValueExact()); //编码
            barCodeModel.setFNumber(code.getBarCode()); //编码
            barCodeModel.setFBarCode(code.getBarCode()); //条码

            barCodeModel.setF_JH(code.getJH()); //卷号
            barCodeModel.setFCreateOrgId(new HashMap<String, String>() {{
                put("FNumber", code.getOrgNumber() == null ? "" : code.getOrgNumber());
            }});//创建组织
            barCodeModel.setFBarCodeRule(new HashMap<String, String>() {{
                put("FNumber", "07");
            }});//  条码规则

            barCodeModel.setF_CDZF(code.getF_CDZF());
            barCodeModel.setFMaterialId(new HashMap<String, String>() {{
                put("FNumber", code.getMaterialNumber() == null ? "" : code.getMaterialNumber());
            }}); //物料编码

            barCodeModel.setFLot(new HashMap<String, String>() {{
                put("FNumber", code.getLot() == null ? "" : code.getLot());
            }});
            barCodeModel.setFAuxiliaryUnitId(new HashMap<String, String>() {{
                put("FNumber", code.getAuxUnit() == null ? "" : code.getAuxUnit());
            }});
//        barCodeModel.setFAuxiliaryQty(new BigDecimal(code.getAuxQty()));
            barCodeModel.setFAuxiliaryQty(new BigDecimal(1));
            barCodeModel.setFBaseUnitId(new HashMap<String, String>() {{
                put("FNumber", code.getBaseUnit() == null ? "" : code.getBaseUnit());
            }});
            barCodeModel.setFBaseQty(new BigDecimal(code.getBaseQty()));
            barCodeModel.setFQty(new BigDecimal(code.getBaseQty()));
            barCodeModel.setFSupplierId(new HashMap<String, String>() {{
                put("FNumber", code.getSupplierNumber() == null ? "" : code.getSupplierNumber());
            }});
            barCodeModel.setF_WSL_Color(code.getColor());

        }
        else {
            BarCodeModel barCodeModel=new BarCodeModel();
            dataEntity.setModel(barCodeModel);

            barCodeModel.setFNumber(code.getBarCode()); //编码
            barCodeModel.setFBarCode(code.getBarCode()); //条码

            barCodeModel.setF_JH(code.getJH()); //卷号
            barCodeModel.setFCreateOrgId(new HashMap<String, String>() {{
                put("FNumber", code.getOrgNumber() == null ? "" : code.getOrgNumber());
            }});//创建组织
            barCodeModel.setFBarCodeRule(new HashMap<String, String>() {{
                put("FNumber", "07");
            }});//  条码规则

            barCodeModel.setF_CDZF(code.getF_CDZF());
            barCodeModel.setFMaterialId(new HashMap<String, String>() {{
                put("FNumber", code.getMaterialNumber() == null ? "" : code.getMaterialNumber());
            }}); //物料编码

//        barCodeModel.setFAuxPropId(
//                Integer.parseInt(code.getAuxProp()) == 0 ? null : Integer.parseInt(code.getAuxProp())
////                new HashMap<String, BigDecimal>() {{
////                    put("FID", code.getAuxProp() == null ? BigDecimal.valueOf(0) : new BigDecimal(code.getAuxProp()));
////                }}
//        );//辅助属性

            barCodeModel.setFLot(new HashMap<String, String>() {{
                put("FNumber", code.getLot() == null ? "" : code.getLot());
            }});
            barCodeModel.setFAuxiliaryUnitId(new HashMap<String, String>() {{
                put("FNumber", code.getAuxUnit() == null ? "" : code.getAuxUnit());
            }});
//        barCodeModel.setFAuxiliaryQty(new BigDecimal(code.getAuxQty()));
            barCodeModel.setFAuxiliaryQty(new BigDecimal(1));
            barCodeModel.setFBaseUnitId(new HashMap<String, String>() {{
                put("FNumber", code.getBaseUnit() == null ? "" : code.getBaseUnit());
            }});
            barCodeModel.setFBaseQty(new BigDecimal(code.getBaseQty()));
            barCodeModel.setFQty(new BigDecimal(code.getBaseQty()));
            barCodeModel.setFSupplierId(new HashMap<String, String>() {{
                put("FNumber", code.getSupplierNumber() == null ? "" : code.getSupplierNumber());
            }});
            barCodeModel.setF_WSL_Color(code.getColor());
        }
        return form;
    }

    public  Form barCode2(BarCodeForm code) {
        Form form=new Form();

        String barCode = code.getBarCode();//条码
        JSONArray barCodeResult = selectForm.selectBarCodeId(barCode);

        if(barCodeResult.size() > 0) {

            DataEntity  dataEntity=new DataEntity();
            BarCodeModel barCodeModel=new BarCodeModel();
            form.setFormid("BD_BarCodeMainFile");
            form.setData(dataEntity);

            dataEntity.setNeedUpDateFields(new ArrayList<String>(Arrays.asList("FMaterialId","FAuxPropId","FQty","F_CDZF","F_JH")));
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


            JSONArray ja0 = (JSONArray) barCodeResult.get(0);
            BigDecimal fid = ja0.getBigDecimal(0);
            barCodeModel.setFCreateOrgId(new HashMap<String, String>() {{
                put("FNumber", code.getOrgNumber()== null ? "" : code.getOrgNumber());
            }});//创建组织
            JSONObject jsonob = new JSONObject();
            jsonob.put("FID",fid);
            jsonob.put("F_JH",code.getJH());
            jsonob.put("FMaterialId",new HashMap<String, String>() {{
                put("FNumber", code.getMaterialNumber() == null ? "" : code.getMaterialNumber());
            }});
            jsonob.put("FAuxPropId",code.getAuxProp() == "" ? null : Integer.parseInt(code.getAuxProp()));

            jsonob.put("FQty",code.getBaseQty() == null ? 0 : new BigDecimal(code.getBaseQty()));//数量
            jsonob.put("FBaseQty",code.getBaseQty() == null ? 0 : new BigDecimal(code.getBaseQty()));//基础数量
            jsonob.put("F_CDZF",code.getF_CDZF());
            dataEntity.setModel(jsonob);
            log.info("条码替换json: "+JSON.toJSONString(form));
        }
        else{

            DataEntity  dataEntity=new DataEntity();
            BarCodeModel barCodeModel=new BarCodeModel();

            form.setFormid("BD_BarCodeMainFile");
            form.setData(dataEntity);

            dataEntity.setNeedUpDateFields(new ArrayList());
            dataEntity.setNeedReturnFields( new ArrayList());
            dataEntity.setIsDeleteEntry("true");
            dataEntity.setSubSystemId("");
            dataEntity.setIsVerifyBaseDataField("false");
            dataEntity.setIsEntryBatchFill("true");
            dataEntity.setValidateFlag("true");
            dataEntity.setNumberSearch("true");
            dataEntity.setIsAutoAdjustField("false");
            dataEntity.setInterationFlags("");
            dataEntity.setIgnoreInterationFlag("");
            dataEntity.setModel(barCodeModel);

            barCodeModel.setFNumber(code.getBarCode()); //编码
            barCodeModel.setFBarCode(code.getBarCode()); //条码
            barCodeModel.setF_JH(code.getJH()); //卷号
            barCodeModel.setFCreateOrgId(new HashMap<String, String>() {{
                put("FNumber", code.getOrgNumber()== null ? "" : code.getOrgNumber());
            }});//创建组织
            barCodeModel.setFBarCodeRule(new HashMap<String, String>() {{
                put("FNumber", "07");
            }});//  条码规则

            barCodeModel.setF_CDZF(code.getF_CDZF());
            barCodeModel.setFMaterialId(new HashMap<String, String>() {{
                put("FNumber", code.getMaterialNumber() == null ? "" : code.getMaterialNumber());
            }}); //物料编码

            barCodeModel.setFLot(new HashMap<String, String>() {{
                put("FNumber", code.getLot() == null ? "" : code.getLot());
            }});
            barCodeModel.setFAuxiliaryUnitId(new HashMap<String, String>() {{
                put("FNumber", code.getAuxUnit() == null ? "" : code.getAuxUnit());
            }});
//        barCodeModel.setFAuxiliaryQty(new BigDecimal(code.getAuxQty()));
            barCodeModel.setFAuxiliaryQty(new BigDecimal(1));
            barCodeModel.setFBaseUnitId(new HashMap<String, String>() {{
                put("FNumber", code.getBaseUnit() == null ? "" : code.getBaseUnit());
            }});
            barCodeModel.setFBaseQty(new BigDecimal(code.getBaseQty()));
            barCodeModel.setFQty(new BigDecimal(code.getBaseQty()));
            barCodeModel.setFSupplierId(new HashMap<String, String>() {{
                put("FNumber", code.getSupplierNumber() == null ? "" : code.getSupplierNumber());
            }});
            log.info("自制新增条码json: "+JSON.toJSONString(form));

            kingdeeFormSaveSoso.barCodeSSA(form);

        }

        return form;


    }

    public Form checkList(CheckList checkListform){
        Form form=new Form();
        DataEntity  dataEntity=new DataEntity();
        CheckListModel checkListModel=new CheckListModel();

        List<CheckListEntity> checkListEntityList = new ArrayList<>();

        CheckListArray[] checkListArrays = checkListform.getCheckListArray();

        form.setFormid("QM_InspectBill");
        form.setData(dataEntity);

        dataEntity.setNeedUpDateFields(new ArrayList());
        dataEntity.setNeedReturnFields( new ArrayList());
        dataEntity.setIsDeleteEntry("true");
        dataEntity.setSubSystemId("");
        dataEntity.setIsVerifyBaseDataField("false");
        dataEntity.setIsEntryBatchFill("true");
        dataEntity.setValidateFlag("true");
        dataEntity.setNumberSearch("true");
        dataEntity.setIsAutoAdjustField("false");
        dataEntity.setInterationFlags("");
        dataEntity.setIgnoreInterationFlag("");
//        dataEntity.setIsAutoSubmitAndAudit("true");
        dataEntity.setModel(checkListModel);
        if(!Objects.equals(checkListform.getFid(), "") && !Objects.equals(checkListform.getFid(), "自动生成")){
            checkListModel.setFid(Integer.parseInt(checkListform.getFid()));
        }
        else {
            checkListModel.setFid(0);
            //dataEntity.setIsAutoSubmitAndAudit("true");
        }
        checkListModel.setFBillTypeID(new HashMap<String, String>() {{
            put("FNumber", "JYD001_SYS");
        }});//  单据类型
        if(Objects.equals(checkListform.getBillTypeNumber(), "SLD03_SYS"))
        {
            checkListModel.setFBusinessType("2");
        }
        else
        {
            checkListModel.setFBusinessType("1");
        }
        checkListModel.setF_PH3(checkListform.getPhvalue());
        checkListModel.setF_SCMMS(checkListform.getOmvalue());
        checkListModel.setF_scwm(checkListform.getWmvalue());
        checkListModel.setF_SCMF(checkListform.getMfvalue());


        checkListModel.setFDATE(checkListform.getCheckDate()); //日期
        checkListModel.setF_JYLX("白坯");
        checkListModel.setF_SLTZD1(checkListform.getSourceBillNo());
        checkListModel.setFSourceOrgId(new HashMap<String, String>() {{
            put("FNumber", checkListform.getOrgNumber());
        }});  //  来源组织
        checkListModel.setFInspectOrgId(new HashMap<String, String>() {{
            put("FNumber", checkListform.getOrgNumber());
        }});//  质检组织
        checkListModel.setF_BH2(checkListform.getBagNumber());
        checkListModel.setFDescription(checkListform.getBagNote());
        checkListModel.setF_BPJY(true);
        checkListModel.setFInspectorId(new HashMap<String, String>() {{
            put("FNumber", checkListform.getCheckerNumber());
        }});

        checkListModel.setF_SUWI_XSY4(new HashMap<String, String>() {{//销售员
            put("FNumber", checkListform.getXsy());
        }});
        checkListModel.setF_SUWI_BM2(new HashMap<String, String>() {{//业务员部门
            put("FNumber", checkListform.getYwbm());
        }});

        checkListModel.setFEntity(checkListEntityList);//

        BigDecimal allMeter = new BigDecimal(0);

        BigDecimal actReceiveQty = new BigDecimal(checkListform.getActReceiveQty());
        if(Objects.equals(actReceiveQty, new BigDecimal(0)))
        {
            String receiveFEntryId = checkListform.getReceiveFEntryId() == null ? "0" : checkListform.getReceiveFEntryId();
            JSONArray ja = selectForm.selectCheckJoinQty(receiveFEntryId);
            if(ja.size() > 0) {
                JSONArray ja0 = (JSONArray) ja.get(0);
                BigDecimal FCheckBaseQty = ja0.getBigDecimal(0);
                for (CheckListArray checkListArray: checkListArrays) {
                    allMeter = allMeter.add(new BigDecimal(checkListArray.getMeter()));
                }
                actReceiveQty = FCheckBaseQty.add(allMeter);
            }
        }

        for (CheckListArray checkListArray: checkListArrays) {

            CheckListEntity checkListEntity = new CheckListEntity();

            checkListEntity.setFStockId(new HashMap<String, String>() {{
                put("Fnumber", checkListform.getCk());//
            }});//物料编码

            checkListEntity.setFMaterialId(new HashMap<String, String>() {{
                put("Fnumber", checkListform.getMaterialNumber());//
            }});//物料编码
            checkListEntity.setFUnitID(new HashMap<String, String>() {{
                put("Fnumber", checkListform.getUnitNumber());//
            }});//单位
            checkListEntity.setFBaseUnitId(new HashMap<String, String>() {{
                put("Fnumber", checkListform.getUnitNumber());//
            }});//基本单位
            checkListEntity.setF_MS2(checkListArray.getMeter());
            //allMeter = allMeter.add(new BigDecimal(checkListArray.getMeter()));
            checkListEntity.setF_JH(checkListArray.getSeq());
            checkListEntity.setF_TXM(checkListArray.getBarCode());;

//            if(Objects.equals(checkListform.getFid(), "") || Objects.equals(checkListform.getFid(), "自动生成")) {
//                BarCodeForm barCodeForm = new BarCodeForm();
//                barCodeForm.setMaterialNumber(checkListform.getMaterialNumber());
//                barCodeForm.setMaterialName(checkListform.getMaterialName());
//                barCodeForm.setSpecification(checkListform.getSpecification());
//                barCodeForm.setAuxProp(checkListform.getAuxPropId());
//                barCodeForm.setLot(checkListform.getLotNumber());
//                barCodeForm.setAuxUnit(checkListform.getExtAuxUnitNumber());
//                barCodeForm.setAuxQty(checkListform.getQty6());
//                barCodeForm.setBaseUnit(checkListform.getBaseUnitNumber());
//                barCodeForm.setBaseQty(checkListArray.getMeter());
//                barCodeForm.setSupplierNumber(checkListform.getSupplierNumber());
//                barCodeForm.setBarCode(checkListArray.getBarCode());
//                barCodeForm.setJH(checkListArray.getSeq());
//                barCodeForm.setOrgNumber(checkListform.getOrgNumber());//创建组织
//                saveTokingdee.saveBarCode(barCodeForm);//保存到条码主档
//            }

            checkListEntity.setF_WTMS(checkListArray.getNote());
            checkListEntity.setFSupplierId(new HashMap<String, String>() {{
                put("Fnumber", checkListform.getSupplierNumber());//
            }});
            checkListEntity.setFSrcBillType0("PUR_ReceiveBill");
            checkListEntity.setFSrcBillNo0(checkListform.getSourceBillNo());
            checkListEntity.setFSrcInterId0(Integer.parseInt(checkListform.getReceiveFid() == null ? "0" : checkListform.getReceiveFid()));
            checkListEntity.setFSrcEntryId0(Integer.parseInt(checkListform.getReceiveFEntryId() == null ? "0" : checkListform.getReceiveFEntryId()));
            checkListEntity.setFLot(new HashMap<String, String>() {{
                put("Fnumber", checkListform.getLotNumber());
            }});//批号
            String isPass = checkListform.getIsPass();
            if(Objects.equals(isPass, "合格")) {
                checkListEntity.setFInspectQty(new BigDecimal(checkListArray.getMeter()));//检验数量

                checkListEntity.setFQualifiedQty(new BigDecimal(checkListArray.getMeter()));//合格数量

                checkListEntity.setFUnqualifiedQty(BigDecimal.valueOf(0));// 不合格数量

                checkListEntity.setFInspectResult("1");


                PolicyDetail[] policyDetails = {new PolicyDetail(
                        new HashMap<String, String>() {{
                            put("Fnumber", checkListform.getMaterialNumber());//
                        }},"1",new BigDecimal(checkListArray.getMeter()),new BigDecimal(checkListArray.getMeter()),"A"
                )};
                checkListEntity.setFPolicyDetail(policyDetails);
            }
            if(Objects.equals(isPass, "不合格")) {
                checkListEntity.setFInspectQty(new BigDecimal(checkListArray.getMeter()));//检验数量

                checkListEntity.setFQualifiedQty(BigDecimal.valueOf(0));//合格数量

                checkListEntity.setFUnqualifiedQty(new BigDecimal(checkListArray.getMeter()));// 不合格数量

                checkListEntity.setFInspectResult("2");

                PolicyDetail[] policyDetails = {new PolicyDetail(
                        new HashMap<String, String>() {{
                            put("Fnumber", checkListform.getMaterialNumber());//
                        }},"2",new BigDecimal(checkListArray.getMeter()),new BigDecimal(checkListArray.getMeter()),"F"
                )};
                checkListEntity.setFPolicyDetail(policyDetails);
            }
            if(Objects.equals(isPass, "让步接收")) {
                checkListEntity.setFInspectQty(new BigDecimal(checkListArray.getMeter()));//检验数量

                checkListEntity.setFQualifiedQty(new BigDecimal(checkListArray.getMeter()));//合格数量

                checkListEntity.setFUnqualifiedQty(BigDecimal.valueOf(0));// 不合格数量

                checkListEntity.setFInspectResult("2");

                PolicyDetail[] policyDetails = {new PolicyDetail(
                        new HashMap<String, String>() {{
                            put("Fnumber", checkListform.getMaterialNumber());//
                        }},"2",new BigDecimal(checkListArray.getMeter()),new BigDecimal(checkListArray.getMeter()),"B"
                )};
                checkListEntity.setFPolicyDetail(policyDetails);
            }

//            ReferDetail[] referDetails = {new ReferDetail(
//                    "PUR_ReceiveBill",
//                    Integer.parseInt(checkListform.getReceiveFid() == null ? "0" : checkListform.getReceiveFid()),
//                    Integer.parseInt(checkListform.getReceiveFEntryId() == null ? "0" : checkListform.getReceiveFEntryId())
//            )};
//            checkListEntity.setFReferDetail(referDetails);

            LinkDetail[] linkDetails = {new LinkDetail(//QM_PURReceive2Inspect
                    "QM_PURReceive2Inspect","T_PUR_ReceiveEntry",
                    Integer.parseInt(checkListform.getReceiveFid() == null ? "0" : checkListform.getReceiveFid()),
                    Integer.parseInt(checkListform.getReceiveFEntryId() == null ? "0" : checkListform.getReceiveFEntryId()),
                    actReceiveQty,
                    actReceiveQty
            )};
            checkListEntity.setFEntity_Link(linkDetails);

            checkListEntityList.add(checkListEntity);
        }
        return form;
    }
    public Form checkList2(CheckList2 checkListform){
        log.info("web保存数据: "+ JSON.toJSONString(checkListform));
        Form form=new Form();
        DataEntity  dataEntity=new DataEntity();
        CheckListModel2 checkListModel=new CheckListModel2();//检验单的内容

        List<CheckListEntity2> checkListEntityList = new ArrayList<>();

        CheckEntry2[] checkListArrays = checkListform.getCheckListArray();//分录
        CheckEntryCD2[] checkListCdArray = checkListform.getCheckListCdArray();//子分录
        log.info("疵点保存数据: "+checkListform);
        form.setFormid("QM_InspectBill");
        form.setData(dataEntity);

        dataEntity.setNeedUpDateFields(new ArrayList());
        dataEntity.setNeedReturnFields( new ArrayList());
        dataEntity.setIsDeleteEntry("true");
        dataEntity.setSubSystemId("");
        dataEntity.setIsVerifyBaseDataField("false");
        dataEntity.setIsEntryBatchFill("true");
        dataEntity.setValidateFlag("true");
        dataEntity.setNumberSearch("true");
        dataEntity.setIsAutoAdjustField("false");
        dataEntity.setInterationFlags("");
        dataEntity.setIgnoreInterationFlag("");
//        dataEntity.setIsAutoSubmitAndAudit("true");
        dataEntity.setModel(checkListModel);
//        if(!Objects.equals(checkListform.getFid(), "") && !Objects.equals(checkListform.getFid(), "自动生成")){
//            checkListModel.setFid(Integer.parseInt(checkListform.getFid()));
//        }
//        else {
//            checkListModel.setFid(0);
//            //dataEntity.setIsAutoSubmitAndAudit("true");
//        }
        checkListModel.setFBillTypeID(new HashMap<String, String>() {{
            put("FNumber", "JYD001_SYS");
        }});//  单据类型
        if(Objects.equals(checkListform.getBillTypeNumber(), "SLD03_SYS"))
        {
            checkListModel.setFBusinessType("2");
        }
        else
        {
            checkListModel.setFBusinessType("1");
        }
//        SimpleDateFormat formatter = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
//        String dateString = formatter.format(new Date());
        checkListModel.setFDATE(checkListform.getFdata()); //日期
        checkListModel.setF_JYLX(checkListform.getJylx());//检验类型
        checkListModel.setFSourceOrgId(new HashMap<String, String>() {{
            put("FNumber", checkListform.getOrgNumber());
        }});  //  来源组织
        checkListModel.setFInspectOrgId(new HashMap<String, String>() {{
            put("FNumber", checkListform.getOrgNumber());
        }});//  质检组织
        checkListModel.setF_BH2(checkListform.getBagNumber());
        checkListModel.setFDescription(checkListform.getBagNote());
        checkListModel.setF_CPJY(true);
        checkListModel.setF_CPJYYBASE(new HashMap<String, String>() {{
            put("FNumber", checkListform.getCheckerNumber());
        }});


        checkListModel.setF_SUWI_XSY4(new HashMap<String, String>() {{//销售员
            put("FNumber", checkListform.getXsy());
        }});
        checkListModel.setF_SUWI_BM2(new HashMap<String, String>() {{//业务员部门
            put("FNumber", checkListform.getYwbm());
        }});
        checkListModel.setF_SLTZD1(checkListform.getUpstreamNumber());//收料通知单号
        checkListModel.setF_VBPS_KH(checkListform.getKh());//客户


        checkListModel.setF_CPJYY(checkListform.getBarCodevalue());//条码

        checkListModel.setFEntity(checkListEntityList);//分录
        checkListModel.setF_GH(checkListform.getGangNumber());
        BigDecimal allMeter = new BigDecimal(0);

        BigDecimal actReceiveQty = new BigDecimal(checkListform.getActReceiveQty());
        if(Objects.equals(actReceiveQty, new BigDecimal(0)))
        {
            String receiveFEntryId = checkListform.getReceiveFEntryId() == null ? "0" : checkListform.getReceiveFEntryId();
            JSONArray ja = selectForm.selectCheckJoinQty(receiveFEntryId);
            if(ja.size() > 0) {
                JSONArray ja0 = (JSONArray) ja.get(0);
                BigDecimal FCheckBaseQty = ja0.getBigDecimal(0);
                for (CheckEntry2 checkListArray: checkListArrays) {
                    allMeter = allMeter.add(new BigDecimal(checkListArray.getMeter()));
                }
                actReceiveQty = FCheckBaseQty.add(allMeter);
            }
        }

        for (CheckEntry2 checkListArray: checkListArrays) {

            CheckListEntity2 checkListEntity2 = new CheckListEntity2();
            checkListEntity2.setFMaterialId(new HashMap<String, String>() {{
                put("Fnumber", checkListform.getMaterialNumber());//
            }});//物料编码
            checkListEntity2.setFUnitID(new HashMap<String, String>() {{
                put("Fnumber", checkListform.getUnitNumber());//
            }});//单位
            checkListEntity2.setFBaseUnitId(new HashMap<String, String>() {{
                put("Fnumber", checkListform.getUnitNumber());//
            }});//基本单位
            checkListEntity2.setF_MS2(checkListArray.getMeter());


//            checkListEntity2.setFSupplierId(new HashMap<String, String>() {{//供应商
//                put("Fnumber", checkListform.getGys());
//            }});
            checkListEntity2.setFSupplierId(new HashMap<String, String>() {{
                put("Fnumber", checkListform.getSupplierNumber());//
            }});
            checkListEntity2.setFStockId(new HashMap<String, String>() {{//仓库
                put("Fnumber", checkListform.getCk());//
            }});//基本单位

            //allMeter = allMeter.add(new BigDecimal(checkListArray.getMeter()));
            checkListEntity2.setF_JH(checkListArray.getSeq());
            checkListEntity2.setF_TXM(checkListArray.getBarCode());;
            checkListEntity2.setF_Color(checkListArray.getFAuxPropId());//辅助属性(文本)
            BigDecimal talol = BigDecimal.ZERO;//疵点总分
            String barcode=checkListArray.getBarCode();//获取当前分录的条形码
//
            ArrayList<DefectDetail> DefectDetails = new ArrayList<>();
            for (CheckEntryCD2 single: checkListCdArray) {
                String zientrybarCode = single.getBarCode();//条码
                if (StringUtils.equals(barcode,zientrybarCode)){
                    String jy = checkListform.getJylx().contains("印花")? "QXLX000001" : "QXLX000002";
//                    String jy=StringUtils.equals(checkListform.getJylx(),"印花")?"QXLX000001":"QXLX000002";
                    String cdname = single.getCdname();
                    String cdnameValue="";
                    if (cdname!=null && cdname!=""){
                        cdnameValue = fNumberMap.get(cdname);
                    }
                    BigDecimal bigDecimal = new BigDecimal(single.getCount());
                    talol=talol.add(bigDecimal);

                    DefectDetail defectDetail = new DefectDetail(new NumberDetail(jy),new NumberDetail(cdnameValue),
                            single.getLocal(),single.getCdlenth(), single.getScore(),Long.valueOf(single.getCdvalue()),
                            single.getCount());
                    DefectDetails.add(defectDetail);
                }

            }
//            //保存条码主档 点一次生成检验单才去写条码主档
//            if((Objects.equals(checkListform.getFid(), "") || Objects.equals(checkListform.getFid(), "自动生成")) && !checkListArray.getBarCode().contains("repair")) {
//                BarCodeForm barCodeForm = new BarCodeForm();
//                barCodeForm.setMaterialNumber(checkListform.getMaterialNumber());
//                barCodeForm.setMaterialName(checkListform.getMaterialName());
//                barCodeForm.setSpecification(checkListform.getSpecification());
//                barCodeForm.setAuxProp(checkListform.getAuxPropId());
//                barCodeForm.setLot(checkListform.getLotNumber());
//                barCodeForm.setAuxUnit(checkListform.getExtAuxUnitNumber());
//                barCodeForm.setAuxQty(checkListform.getQty6());
//                barCodeForm.setBaseUnit(checkListform.getBaseUnitNumber());
//                barCodeForm.setBaseQty(checkListArray.getMeter());
//                barCodeForm.setSupplierNumber(checkListform.getSupplierNumber());
//                barCodeForm.setBarCode(checkListArray.getBarCode());
//                barCodeForm.setJH(checkListArray.getSeq());
//                barCodeForm.setfZongfen(talol);
//                barCodeForm.setOrgNumber(checkListform.getOrgNumber());//组织
//                saveTokingdee.saveBarCode(barCodeForm);
//            }

            checkListEntity2.setF_WTMS(checkListArray.getRemark_th());

            checkListEntity2.setFLot(new HashMap<String, String>() {{
                put("Fnumber", checkListform.getLotNumber());
            }});//批号
            checkListEntity2.setFSrcBillType0("PUR_ReceiveBill");
            checkListEntity2.setFSrcBillNo0(checkListform.getSourceBillNo());
            checkListEntity2.setFSrcInterId0(Integer.parseInt(checkListform.getReceiveFid() == null ? "0" : checkListform.getReceiveFid()));
            checkListEntity2.setFSrcEntryId0(Integer.parseInt(checkListform.getReceiveFEntryId() == null ? "0" : checkListform.getReceiveFEntryId()));

            String isPass = checkListArray.getIsPass_th();
            //判断”卷合格判定“是
            if(Objects.equals(isPass, "合格")) {
                checkListEntity2.setFInspectQty(new BigDecimal(checkListArray.getMeter()));//检验数量

                checkListEntity2.setFQualifiedQty(new BigDecimal(checkListArray.getMeter()));//合格数量

                checkListEntity2.setFUnqualifiedQty(BigDecimal.valueOf(0));// 不合格数量

                checkListEntity2.setFInspectResult("1");

                checkListEntity2.setF_HgpdText("合格");


                PolicyDetail[] policyDetails = {new PolicyDetail(
                        new HashMap<String, String>() {{
                            put("Fnumber", checkListform.getMaterialNumber());//
                        }},"1",new BigDecimal(checkListArray.getMeter()),new BigDecimal(checkListArray.getMeter()),"A"
                )};
                checkListEntity2.setFPolicyDetail(policyDetails);
            }
            if(Objects.equals(isPass, "让步接收")) {
                checkListEntity2.setFInspectQty(new BigDecimal(checkListArray.getMeter()));//检验数量

                checkListEntity2.setFQualifiedQty(new BigDecimal(checkListArray.getMeter()));//合格数量

                checkListEntity2.setFUnqualifiedQty(BigDecimal.valueOf(0));// 不合格数量

                checkListEntity2.setFInspectResult("2");

                checkListEntity2.setF_HgpdText("让步接收");

                PolicyDetail[] policyDetails = {new PolicyDetail(
                        new HashMap<String, String>() {{
                            put("Fnumber", checkListform.getMaterialNumber());//
                        }},"2",new BigDecimal(checkListArray.getMeter()),new BigDecimal(checkListArray.getMeter()),"B"
                )};
                checkListEntity2.setFPolicyDetail(policyDetails);
            }
            if(Objects.equals(isPass, "返修")) {
                checkListEntity2.setFInspectQty(new BigDecimal(checkListArray.getMeter()));//检验数量

                checkListEntity2.setFQualifiedQty(BigDecimal.valueOf(0));//合格数量

                checkListEntity2.setFUnqualifiedQty(new BigDecimal(checkListArray.getMeter()));// 不合格数量

                checkListEntity2.setFInspectResult("2");

                checkListEntity2.setF_HgpdText("返修");

                PolicyDetail[] policyDetails = {new PolicyDetail(
                        new HashMap<String, String>() {{
                            put("Fnumber", checkListform.getMaterialNumber());//
                        }},"2",new BigDecimal(checkListArray.getMeter()),new BigDecimal(checkListArray.getMeter()),"F"
                )};
                checkListEntity2.setFPolicyDetail(policyDetails);
            }
            if(Objects.equals(isPass, "报废")) {
                checkListEntity2.setFInspectQty(new BigDecimal(checkListArray.getMeter()));//检验数量

                checkListEntity2.setFQualifiedQty(BigDecimal.valueOf(0));//合格数量

                checkListEntity2.setFUnqualifiedQty(new BigDecimal(checkListArray.getMeter()));// 不合格数量

                checkListEntity2.setFInspectResult("2");

                checkListEntity2.setF_HgpdText("报废");

                PolicyDetail[] policyDetails = {new PolicyDetail(
                        new HashMap<String, String>() {{
                            put("Fnumber", checkListform.getMaterialNumber());//
                        }},"2",new BigDecimal(checkListArray.getMeter()),new BigDecimal(checkListArray.getMeter()),"H"
                )};
                checkListEntity2.setFPolicyDetail(policyDetails);
            }


            LinkDetail[] linkDetails = {new LinkDetail(//QM_PURReceive2Inspect
                    "2336a79f-e537-4a3b-8474-7dd82e40bca0","T_PUR_ReceiveEntry",
                    Integer.parseInt(checkListform.getReceiveFid() == null ? "0" : checkListform.getReceiveFid()),
                    Integer.parseInt(checkListform.getReceiveFEntryId() == null ? "0" : checkListform.getReceiveFEntryId()),
                    actReceiveQty,
                    actReceiveQty
            )};
            checkListEntity2.setFEntity_Link(linkDetails);
            checkListEntity2.setF_SUWI_XSDDH(checkListform.getSourceBillNo());
            checkListEntity2.setF_SCZ(checkListArray.getActualValue_th());
            checkListEntity2.setF_FS(checkListArray.getPcsNum_th());
            checkListEntity2.setF_GD(checkListArray.getTextValue_th());
            checkListEntity2.setF_QMF1(checkListArray.getDoorWidthAll1_th());
            checkListEntity2.setF_QMF2(checkListArray.getDoorWidthAll2_th());
            checkListEntity2.setF_QMF3(checkListArray.getDoorWidthAll3_th());
            checkListEntity2.setF_YXMF1(checkListArray.getDoorWidthAvailable1_th());
            checkListEntity2.setF_YXMF2(checkListArray.getDoorWidthAvailable2_th());
            checkListEntity2.setF_YXMF3(checkListArray.getDoorWidthAvailable3_th());
            checkListEntity2.setF_YCKY(StringUtils.equals(checkListArray.getIsAndExample_th(),"true")?"符合":"不符合");
            checkListEntity2.setF_YCKYZ(checkListArray.getAndExample_th());
            checkListEntity2.setF_JNBZC(StringUtils.equals(checkListArray.getIsJNBZC_th(),"true")?"符合":"不符合");
            checkListEntity2.setF_JNBZ(checkListArray.getJNBZC_th());
            checkListEntity2.setF_JNTWC(StringUtils.equals(checkListArray.getIsJNTWC_th(),"true")?"符合":"不符合");
            checkListEntity2.setF_JNTZ(checkListArray.getJNTWC_th());

            checkListEntity2.setFDefectDetail(DefectDetails);
            checkListEntityList.add(checkListEntity2);

        }
        return form;
    }

    public void saveBarCode(CheckList checkListform){
        CheckListArray[] checkListArrays = checkListform.getCheckListArray();
        for (CheckListArray checkListArray: checkListArrays) {
//            if(Objects.equals(checkListform.getFid(), "") || Objects.equals(checkListform.getFid(), "自动生成")) {
                selectForm.deleteBarCode(checkListArray.getBarCode());
                BarCodeForm barCodeForm = new BarCodeForm();
                barCodeForm.setMaterialNumber(checkListform.getMaterialNumber());
                barCodeForm.setMaterialName(checkListform.getMaterialName());
                barCodeForm.setSpecification(checkListform.getSpecification());
                barCodeForm.setAuxProp(checkListform.getAuxPropId());
                barCodeForm.setLot(checkListform.getLotNumber());
                barCodeForm.setAuxUnit(checkListform.getExtAuxUnitNumber());
                barCodeForm.setAuxQty(checkListform.getQty6());
                barCodeForm.setBaseUnit(checkListform.getBaseUnitNumber());
                barCodeForm.setBaseQty(checkListArray.getMeter());
                barCodeForm.setSupplierNumber(checkListform.getSupplierNumber());
                barCodeForm.setBarCode(checkListArray.getBarCode());
                barCodeForm.setJH(checkListArray.getSeq());
                barCodeForm.setOrgNumber(checkListform.getOrgNumber());//创建组织
                saveTokingdee.saveBarCode(barCodeForm);//保存到条码主档
//            }
        }
    }
    public void saveBarCode2(CheckList2 checkListform){
        CheckEntry2[] checkListArrays = checkListform.getCheckListArray();//分录
        CheckEntryCD2[] checkListCdArray = checkListform.getCheckListCdArray();//子分录
        for (CheckEntry2 checkListArray: checkListArrays) {
            //删除条码
            //selectForm.deleteBarCode(checkListArray.getBarCode());

            BigDecimal talol = BigDecimal.ZERO;//疵点总分
            String barcode = checkListArray.getBarCode();//获取当前分录的条形码
            ArrayList<DefectDetail> DefectDetails = new ArrayList<>();
            for (CheckEntryCD2 single : checkListCdArray) {
                String zientrybarCode = single.getBarCode();//条码
                if (StringUtils.equals(barcode, zientrybarCode)) {
                    String jy = checkListform.getJylx().contains("印花")? "QXLX000001" : "QXLX000002";
                    String cdname = single.getCdname();
                    String cdnameValue = "";
                    if (cdname != null && cdname != "") {
                        cdnameValue = fNumberMap.get(cdname);
                    }
                    BigDecimal bigDecimal = new BigDecimal(single.getCount());
                    talol = talol.add(bigDecimal);

                    DefectDetail defectDetail = new DefectDetail(new NumberDetail(jy), new NumberDetail(cdnameValue),
                            single.getLocal(), single.getCdlenth(), single.getScore(), Long.valueOf(single.getCdvalue()),
                            single.getCount());
                    DefectDetails.add(defectDetail);
                }
            }

            //保存条码主档 点一次生成检验单才去写条码主档
            if (!checkListArray.getBarCode().contains("repair")) {
//                if (Objects.equals(checkListform.getFid(), "") || Objects.equals(checkListform.getFid(), "自动生成")) {


                    BarCodeForm barCodeForm = new BarCodeForm();
                    barCodeForm.setMaterialNumber(checkListform.getMaterialNumber());
                    barCodeForm.setMaterialName(checkListform.getMaterialName());
                    barCodeForm.setSpecification(checkListform.getSpecification());
                    barCodeForm.setAuxProp(checkListform.getAuxPropId());
                    barCodeForm.setLot(checkListform.getLotNumber());
                    barCodeForm.setAuxUnit(checkListform.getExtAuxUnitNumber());
                    barCodeForm.setAuxQty(checkListform.getQty6());
                    barCodeForm.setBaseUnit(checkListform.getBaseUnitNumber());
                    barCodeForm.setBaseQty(checkListArray.getMeter());
                    barCodeForm.setSupplierNumber(checkListform.getSupplierNumber());
                    barCodeForm.setBarCode(checkListArray.getBarCode());
                    barCodeForm.setJH(checkListArray.getSeq());
                    barCodeForm.setF_CDZF(talol);
                    barCodeForm.setOrgNumber(checkListform.getOrgNumber());//组织
                    barCodeForm.setColor(checkListform.getColor());
                    saveTokingdee.saveBarCode(barCodeForm);

            }
        }
    }
    public void saveBarCode3(CheckList2 checkListform){
        CheckEntry2[] checkListArrays = checkListform.getCheckListArray();//分录
        CheckEntryCD2[] checkListCdArray = checkListform.getCheckListCdArray();//子分录
        String clickjh = checkListform.getClickjh();
        for (CheckEntry2 checkListArray: checkListArrays) {
            if ( StringUtils.equals(clickjh,checkListArray.getSeq())) {
                log.info("自制条码更新Seq值："+checkListArray.getSeq());
                BigDecimal talol = BigDecimal.ZERO;//疵点总分
                String barcode = checkListArray.getBarCode();//获取当前分录的条形码
                ArrayList<DefectDetail> DefectDetails = new ArrayList<>();
                for (CheckEntryCD2 single : checkListCdArray) {
                    String zientrybarCode = single.getBarCode();//条码
                    if (StringUtils.equals(barcode, zientrybarCode)) {
                        String jy = checkListform.getJylx().contains("印花") ? "QXLX000001" : "QXLX000002";
//                    String jy = StringUtils.equals(checkListform.getJylx(), "印花") ? "QXLX000001" : "QXLX000002";
                        String cdname = single.getCdname();
                        String cdnameValue = "";
                        if (cdname != null && cdname != "") {
                            cdnameValue = fNumberMap.get(cdname);
                        }
                        BigDecimal bigDecimal = new BigDecimal(single.getCount());
                        talol = talol.add(bigDecimal);

                        DefectDetail defectDetail = new DefectDetail(new NumberDetail(jy), new NumberDetail(cdnameValue),
                                single.getLocal(), single.getCdlenth(), single.getScore(), Long.valueOf(single.getCdvalue()),
                                single.getCount());
                        DefectDetails.add(defectDetail);
                    }
                }
                //保存条码主档 点一次生成检验单才去写条码主档
                if (!checkListArray.getBarCode().contains("repair") ) {
                    BarCodeForm barCodeForm = new BarCodeForm();
                    barCodeForm.setMaterialNumber(checkListform.getMaterialNumber());
                    barCodeForm.setMaterialName(checkListform.getMaterialName());
                    barCodeForm.setSpecification(checkListform.getSpecification());
                    barCodeForm.setAuxProp(checkListform.getAuxPropId());
                    barCodeForm.setLot(checkListform.getLotNumber());
                    barCodeForm.setAuxUnit(checkListform.getExtAuxUnitNumber());
                    barCodeForm.setAuxQty(checkListform.getQty6());
                    barCodeForm.setBaseUnit(checkListform.getBaseUnitNumber());
                    barCodeForm.setBaseQty(checkListArray.getMeter());
                    barCodeForm.setSupplierNumber(checkListform.getSupplierNumber());
                    barCodeForm.setBarCode(checkListArray.getBarCode());
                    barCodeForm.setJH(checkListArray.getSeq());
                    barCodeForm.setF_CDZF(talol);
                    barCodeForm.setOrgNumber(checkListform.getOrgNumber());//组织
                    saveTokingdee.saveBarCode2(barCodeForm);

                }
            }
        }
    }
    public Form checkList3(CheckList2 checkListform){

        Form form=new Form();
        DataEntity  dataEntity=new DataEntity();
        CheckListModel2 checkListModel=new CheckListModel2();//检验单的内容

        List<CheckListEntity2> checkListEntityList = new ArrayList<>();

        CheckEntry2[] checkListArrays = checkListform.getCheckListArray();//分录
        CheckEntryCD2[] checkListCdArray = checkListform.getCheckListCdArray();//子分录
        form.setFormid("QM_InspectBill");
        form.setData(dataEntity);

        dataEntity.setNeedUpDateFields(new ArrayList());
        dataEntity.setNeedReturnFields( new ArrayList());
        dataEntity.setIsDeleteEntry("true");
        dataEntity.setSubSystemId("");
        dataEntity.setIsVerifyBaseDataField("false");
        dataEntity.setIsEntryBatchFill("true");
        dataEntity.setValidateFlag("true");
        dataEntity.setNumberSearch("true");
        dataEntity.setIsAutoAdjustField("false");
        dataEntity.setInterationFlags("");
        dataEntity.setIgnoreInterationFlag("");
//        dataEntity.setIsAutoSubmitAndAudit("true");
        dataEntity.setModel(checkListModel);
//        if(!Objects.equals(checkListform.getFid(), "") && !Objects.equals(checkListform.getFid(), "自动生成")){
//            checkListModel.setFid(Integer.parseInt(checkListform.getFid()));
//        }
//        else {
//            checkListModel.setFid(0);
//            //dataEntity.setIsAutoSubmitAndAudit("true");
//        }

        checkListModel.setFBillTypeID(new HashMap<String, String>() {{
            put("FNumber", "JYD004_SYS");
        }});//  单据类型
//        if(Objects.equals(checkListform.getBillTypeNumber(), "SLD03_SYS"))//设置检验单的质检状态
//        {
//            checkListModel.setFBusinessType("2");
//        }
//        else
//        {
//            checkListModel.setFBusinessType("1");
//        }
//        SimpleDateFormat formatter = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
//        String dateString = formatter.format(new Date());
        checkListModel.setFBusinessType("5");
        String fdata=checkListform.getFdata();

        checkListModel.setFDATE(fdata); //日期
        checkListModel.setF_JYLX(checkListform.getJylx());//检验类型
        checkListModel.setFSourceOrgId(new HashMap<String, String>() {{
            put("FNumber", checkListform.getOrgNumber());
        }});  //  来源组织
        checkListModel.setFInspectOrgId(new HashMap<String, String>() {{
            put("FNumber", checkListform.getOrgNumber());
        }});//  质检组织
        checkListModel.setF_BH2(checkListform.getBagNumber());
        checkListModel.setF_SCDD1(checkListform.getScddhNumber());//F_SCDD1 生产订单编号
        checkListModel.setFDescription(checkListform.getBagNote());
        checkListModel.setF_CPJY(true);
        checkListModel.setF_CPJYYBASE(new HashMap<String, String>() {{
            put("FNumber", checkListform.getCheckerNumber());
        }});
        checkListModel.setF_CPJYY(checkListform.getBarCodevalue());//条码
        checkListModel.setFEntity(checkListEntityList);//分录
        checkListModel.setF_GH(checkListform.getGangNumber());

        checkListModel.setF_SUWI_XSY4(new HashMap<String, String>() {{//销售员
            put("FNumber", checkListform.getXsy());
        }});
        checkListModel.setF_SUWI_BM2(new HashMap<String, String>() {{//业务员部门
            put("FNumber", checkListform.getYwbm());
        }});
        checkListModel.setF_VBPS_KH(checkListform.getKh());//客户


        for (CheckEntry2 checkListArray: checkListArrays) {

            CheckListEntity2 checkListEntity2 = new CheckListEntity2();
            checkListEntity2.setF_HH(checkListform.getFlNumber());//花号
            checkListEntity2.setF_HXMS(checkListform.getFlNote());//花型描述

            checkListEntity2.setFMaterialId(new HashMap<String, String>() {{
                put("Fnumber", checkListform.getMaterialNumber());//
            }});//物料编码
            checkListEntity2.setFUnitID(new HashMap<String, String>() {{
                put("Fnumber", "m");//Pcs
//                put("Fnumber", "Pcs");//Pcs
            }});//单位
            checkListEntity2.setFBaseUnitId(new HashMap<String, String>() {{
                put("Fnumber", checkListform.getUnitNumber());//
            }});//基本单位
            checkListEntity2.setF_MS2(checkListArray.getMeter());
            //allMeter = allMeter.add(new BigDecimal(checkListArray.getMeter()));
            checkListEntity2.setF_JH(checkListArray.getSeq());
            checkListEntity2.setF_TXM(checkListArray.getBarCode());;



            checkListEntity2.setF_WTMS(checkListArray.getRemark_th());
            checkListEntity2.setFSupplierId(new HashMap<String, String>() {{
                put("Fnumber", checkListform.getSupplierNumber());//
            }});
            checkListEntity2.setFSrcBillType0("SFC_OperationReport");//源单类型
            checkListEntity2.setFSrcBillNo0(checkListform.getReceiveFid());
//            checkListEntity2.setFSrcBillNo0(checkListform.getOperNumber());
//            checkListEntity2.setFSrcBillNo0(checkListform.getSourceBillNo());
            checkListEntity2.setFSrcInterId0(Integer.parseInt(checkListform.getReceiveFid() == "" ? "0" : checkListform.getReceiveFid()));
            checkListEntity2.setFSrcEntryId0(Integer.parseInt(checkListArray.getFentryId() == "" ? "0" : checkListArray.getFentryId()));


            checkListEntity2.setFLot(new HashMap<String, String>() {{
                put("Fnumber", checkListform.getLotNumber());
            }});//批号
            String isPass = checkListArray.getIsPass_th();
            //判断”卷合格判定“是
            if(Objects.equals(isPass, "合格")) {
                checkListEntity2.setFInspectQty(new BigDecimal(checkListArray.getMeter()));//检验数量

                checkListEntity2.setFQualifiedQty(new BigDecimal(checkListArray.getMeter()));//合格数量

                checkListEntity2.setFUnqualifiedQty(BigDecimal.valueOf(0));// 不合格数量

                checkListEntity2.setFInspectResult("1");

                checkListEntity2.setF_HgpdText("合格");


                PolicyDetail[] policyDetails = {new PolicyDetail(
                        new HashMap<String, String>() {{
                            put("Fnumber", checkListform.getMaterialNumber());//
                        }},"1",new BigDecimal(checkListArray.getMeter()),new BigDecimal(checkListArray.getMeter()),"A"
                )};
                checkListEntity2.setFPolicyDetail(policyDetails);
            }
            if(Objects.equals(isPass, "让步接收")) {
                checkListEntity2.setFInspectQty(new BigDecimal(checkListArray.getMeter()));//检验数量

                checkListEntity2.setFQualifiedQty(new BigDecimal(checkListArray.getMeter()));//合格数量


                checkListEntity2.setFUnqualifiedQty(BigDecimal.valueOf(0));// 不合格数量


                checkListEntity2.setFInspectResult("2");

                checkListEntity2.setF_HgpdText("让步接收");

                PolicyDetail[] policyDetails = {new PolicyDetail(
                        new HashMap<String, String>() {{
                            put("Fnumber", checkListform.getMaterialNumber());//
                        }},"2",new BigDecimal(checkListArray.getMeter()),new BigDecimal(checkListArray.getMeter()),"B"
                )};
                checkListEntity2.setFPolicyDetail(policyDetails);
            }
            if(Objects.equals(isPass, "返修")) {
                checkListEntity2.setFInspectQty(new BigDecimal(checkListArray.getMeter()));//检验数量

                checkListEntity2.setFQualifiedQty(BigDecimal.valueOf(0));//合格数量

                checkListEntity2.setFUnqualifiedQty(new BigDecimal(checkListArray.getMeter()));// 不合格数量

                checkListEntity2.setFInspectResult("2");

                checkListEntity2.setF_HgpdText("返修");

                PolicyDetail[] policyDetails = {new PolicyDetail(
                        new HashMap<String, String>() {{
                            put("Fnumber", checkListform.getMaterialNumber());//
                        }},"2",new BigDecimal(checkListArray.getMeter()),new BigDecimal(checkListArray.getMeter()),"C"
                )};
                checkListEntity2.setFPolicyDetail(policyDetails);
            }
            if(Objects.equals(isPass, "报废")) {
                checkListEntity2.setFInspectQty(new BigDecimal(checkListArray.getMeter()));//检验数量

                checkListEntity2.setFQualifiedQty(BigDecimal.valueOf(0));//合格数量

                checkListEntity2.setFUnqualifiedQty(new BigDecimal(checkListArray.getMeter()));// 不合格数量

                checkListEntity2.setFInspectResult("2");

                checkListEntity2.setF_HgpdText("报废");

                PolicyDetail[] policyDetails = {new PolicyDetail(
                        new HashMap<String, String>() {{
                            put("Fnumber", checkListform.getMaterialNumber());//
                        }},"2",new BigDecimal(checkListArray.getMeter()),new BigDecimal(checkListArray.getMeter()),"H"
                )};
                checkListEntity2.setFPolicyDetail(policyDetails);
            }


            LinkDetail[] linkDetails = {new LinkDetail(//QM_OperRpt2Inspect
                    "03f1bd26-cc0b-480d-ab36-2863ad9cec32","T_SFC_OPTRPTENTRY",
                    Integer.parseInt(checkListform.getReceiveFid() == null ? "0" : checkListform.getReceiveFid()),
                    Integer.parseInt(checkListArray.getFentryId() == "" ? checkListform.getReceiveFEntryId() : checkListArray.getFentryId()),
                    new BigDecimal(checkListArray.getMeter()),
                    new BigDecimal(checkListArray.getMeter())


            )};
            checkListEntity2.setFEntity_Link(linkDetails);
            checkListEntity2.setF_SUWI_XSDDH(checkListform.getSourceBillNo());
            checkListEntity2.setF_SCZ(checkListArray.getActualValue_th());
            checkListEntity2.setF_FS(checkListArray.getPcsNum_th());
            checkListEntity2.setF_GD(checkListArray.getTextValue_th());
            checkListEntity2.setF_QMF1(checkListArray.getDoorWidthAll1_th());
            checkListEntity2.setF_QMF2(checkListArray.getDoorWidthAll2_th());
            checkListEntity2.setF_QMF3(checkListArray.getDoorWidthAll3_th());
            checkListEntity2.setF_YXMF1(checkListArray.getDoorWidthAvailable1_th());
            checkListEntity2.setF_YXMF2(checkListArray.getDoorWidthAvailable2_th());
            checkListEntity2.setF_YXMF3(checkListArray.getDoorWidthAvailable3_th());
            checkListEntity2.setF_YCKY(StringUtils.equals(checkListArray.getIsAndExample_th(),"true")?"符合":"不符合");
            checkListEntity2.setF_YCKYZ(checkListArray.getAndExample_th());
            checkListEntity2.setF_JNBZC(StringUtils.equals(checkListArray.getIsJNBZC_th(),"true")?"符合":"不符合");
            checkListEntity2.setF_JNBZ(checkListArray.getJNBZC_th());
            checkListEntity2.setF_JNTWC(StringUtils.equals(checkListArray.getIsJNTWC_th(),"true")?"符合":"不符合");
            checkListEntity2.setF_JNTZ(checkListArray.getJNTWC_th());

            String barcode=checkListArray.getBarCode();//获取当前分录的条形码
            ArrayList<DefectDetail> DefectDetails = new ArrayList<>();
            BigDecimal total =BigDecimal.ZERO;
            for (CheckEntryCD2 single: checkListCdArray) {
                String zientrybarCode = single.getBarCode();//条码
                if (StringUtils.equals(barcode,zientrybarCode)){
                    total=total.add(new BigDecimal(String.valueOf(single.getCount()==null?0:single.getCount())));
                    String jy = checkListform.getJylx().contains("印花")? "QXLX000001" : "QXLX000002";
//                    String jy=StringUtils.equals(checkListform.getJylx(),"印花")?"QXLX000001":"QXLX000002";
                    String cdname = single.getCdname();
                    String cdnameValue="";
                    if (cdname!=null && cdname!=""){
                        cdnameValue = fNumberMap.get(cdname);
                    }
                    DefectDetail defectDetail = new DefectDetail(new NumberDetail(jy),
                            new NumberDetail(cdnameValue), single.getLocal(),single.getCdlenth(),
                            single.getScore(),Long.valueOf(single.getCdvalue()),single.getCount());
                    DefectDetails.add(defectDetail);
                }

            }
//            //保存条码主档
//            if((Objects.equals(checkListform.getFid(), "") || Objects.equals(checkListform.getFid(), "自动生成")) && !checkListArray.getBarCode().contains("repair")) {
//                BarCodeForm barCodeForm = new BarCodeForm();
//                barCodeForm.setBarCode(checkListArray.getBarCode());//条形码
//                barCodeForm.setMaterialNumber(checkListform.getMaterialNumber());//物料编码
//                barCodeForm.setMaterialName(checkListform.getMaterialName());//物料名称
//                barCodeForm.setSpecification(checkListform.getSpecification());//规格型号
//                barCodeForm.setAuxProp(checkListArray.getFAuxPropId());//辅助属性id
//                barCodeForm.setBaseQty(checkListArray.getFFinishQty());//数量
//                barCodeForm.setF_CDZF(total);
//                barCodeForm.setOrgNumber(checkListform.getOrgNumber());//组织
//                saveTokingdee.saveBarCode2(barCodeForm);
//            }
            checkListEntity2.setFDefectDetail(DefectDetails);
            checkListEntityList.add(checkListEntity2);

        }
        return form;
    }

    public JSONObject purReceive(CheckList checkListform){
//        String checkBillNumber = checkListform.getCheckBillNumber();
//        if (StringUtils.equals(checkBillNumber,"") || StringUtils.equals(checkBillNumber,"自动生成")){
//
//        }

        JSONArray jaData = selectForm.selectInspectCount(checkListform.getSourceBillNo(),checkListform.getCheckBillNumber());
            BigDecimal size = new BigDecimal(jaData.size());


            CheckListArray[] checkListArrays = checkListform.getCheckListArray();
        BigDecimal length = new BigDecimal(checkListArrays.length);
        BigDecimal tatol = size.add(length);

        BigDecimal allMeter = new BigDecimal(0);

//            BigDecimal maxJH = new BigDecimal(0);
//            for (CheckListArray checkListArray: checkListArrays) {
//                BigDecimal JH = new BigDecimal(checkListArray.getSeq());
//                if(JH.compareTo(maxJH) > 0)
//                {
//                    maxJH = JH;
//                }
//                allMeter = allMeter.add(new BigDecimal(checkListArray.getMeter()));
//            }

            JSONArray ja = selectForm.selectCheckJoinQty(checkListform.getReceiveFEntryId());//返回对应收料通知单的分录数据
            JSONObject joPurReceive = new JSONObject();
            if(ja.size() > 0)
            {
                JSONArray ja0 = (JSONArray) ja.get(0);
                BigDecimal checkJoinQty = ja0.getBigDecimal(0);//检验数量
                BigDecimal qty6 = ja0.getBigDecimal(1);//交货辅助数量
                qty6 = qty6.setScale(0, BigDecimal.ROUND_UP);
                BigDecimal FCheckJoinBaseQty = ja0.getBigDecimal(6);//检验关联数量
                if(tatol.compareTo(qty6) > 0)
                {
                    JSONObject isSuccess = new JSONObject();
                    isSuccess.put("IsSuccess", false);
                    JSONArray errors = new JSONArray();
                    JSONObject message = new JSONObject();
                    message.put("Message", "匹数超出交货辅助数量！");
                    errors.add(message);
                    isSuccess.put("Errors", errors);
                    JSONObject responseStatus = new JSONObject();
                    responseStatus.put("ResponseStatus", isSuccess);
                    joPurReceive.put("Result", responseStatus);

                    return joPurReceive;
                }
//                if(maxJH.compareTo(qty6) > 0)
//                {
//                    JSONObject isSuccess = new JSONObject();
//                    isSuccess.put("IsSuccess", false);
//                    JSONArray errors = new JSONArray();
//                    JSONObject message = new JSONObject();
//                    message.put("Message", "卷号超出交货辅助数量！");
//                    errors.add(message);
//                    isSuccess.put("Errors", errors);
//                    JSONObject responseStatus = new JSONObject();
//                    responseStatus.put("ResponseStatus", isSuccess);
//                    joPurReceive.put("Result", responseStatus);
//
//                    return joPurReceive;
//                }
//                log.info("qty6:"+qty6+"-------allMeter:"+allMeter);
//                if(qty6.compareTo(allMeter)>0){
//                    JSONObject isSuccess = new JSONObject();
//                    isSuccess.put("IsSuccess", false);
//                    JSONArray errors = new JSONArray();
//                    JSONObject message = new JSONObject();
//                    message.put("Message", "总米数超出交货辅助数量！");
//                    errors.add(message);
//                    isSuccess.put("Errors", errors);
//                    JSONObject responseStatus = new JSONObject();
//                    responseStatus.put("ResponseStatus", isSuccess);
//                    joPurReceive.put("Result", responseStatus);
//                    return joPurReceive;
//                }
                log.info("FCheckJoinBaseQty检验关联数量:"+FCheckJoinBaseQty+"-------allMeter:"+allMeter);

//                if(FCheckJoinBaseQty.compareTo(checkJoinQty.add(allMeter)) > 0)//成品不用做
//                {
//                    JSONObject isSuccess = new JSONObject();
//                    isSuccess.put("IsSuccess", true);
//                    JSONObject responseStatus = new JSONObject();
//                    responseStatus.put("ResponseStatus", isSuccess);
//                    joPurReceive.put("Result", responseStatus);
//                }
//                else {
//                    JSONObject isSuccess = new JSONObject();
//                    isSuccess.put("IsSuccess", true);
//                    JSONObject responseStatus = new JSONObject();
//                    responseStatus.put("ResponseStatus", isSuccess);
//                    joPurReceive.put("Result", responseStatus);
////                    BigDecimal actReceiveQty = ja0.getBigDecimal(2);//交货数量
////                    BigDecimal qty = ja0.getBigDecimal(3);//合格数量
////                    BigDecimal qty1 = ja0.getBigDecimal(4);//判退数量
////                    BigDecimal qty2 = ja0.getBigDecimal(5);//让步接收数量
////                    Form purReceiveForm = purReceiveUpdateQty(Integer.parseInt(checkListform.getReceiveFid()),//交货数量
////                            Integer.parseInt(checkListform.getReceiveFEntryId()), checkJoinQty.add(allMeter), qty, qty1, qty2);
////                    joPurReceive = kingdeeFormSaveSoso.purReceiveSSA(purReceiveForm);//保存收料通知单
//                }
            }
            JSONObject isSuccess = new JSONObject();
            isSuccess.put("IsSuccess", true);
            JSONObject responseStatus = new JSONObject();
            responseStatus.put("ResponseStatus", isSuccess);
            joPurReceive.put("Result", responseStatus);
            return joPurReceive;

    }
    public JSONObject purReceive2(CheckList2 checkListform){

        CheckEntry2[] checkListArrays = checkListform.getCheckListArray();

        BigDecimal allMeter = new BigDecimal(0);

        BigDecimal maxJH = new BigDecimal(checkListArrays.length);
//        BigDecimal repairAmount = BigDecimal.ZERO;
//        for (CheckEntry2 checkListArray: checkListArrays) {//使用trim()方法去除首尾空格后，再判断是否为空字符串：
//            String seq ="";
//            if (checkListArray.getSeq().trim().isEmpty()){
//                repairAmount = repairAmount.add(BigDecimal.ONE);
//                seq = "0";
//            }else{
//                seq = checkListArray.getSeq();
//            }
//            BigDecimal JH = new BigDecimal(seq);
//            if(JH.compareTo(maxJH) > 0)
//            {
//                maxJH = JH;
//            }
//            allMeter = allMeter.add(new BigDecimal(checkListArray.getMeter()));
//        }

//        maxJH =maxJH.add(repairAmount);
        JSONArray ja = selectForm.selectCheckJoinQty(checkListform.getReceiveFEntryId());//返回对应收料通知单的分录数据
        JSONObject joPurReceive = new JSONObject();
        if(ja.size() > 0)
        {
            JSONArray ja0 = (JSONArray) ja.get(0);
            BigDecimal checkJoinQty = ja0.getBigDecimal(0);//检验数量
            BigDecimal qty6 = ja0.getBigDecimal(1);//交货辅助数量
            qty6 = qty6.setScale(0, BigDecimal.ROUND_UP);
            BigDecimal FCheckJoinBaseQty = ja0.getBigDecimal(6);//检验关联数量
            if(maxJH.compareTo(qty6) > 0)
            {
                JSONObject isSuccess = new JSONObject();
                isSuccess.put("IsSuccess", false);
                JSONArray errors = new JSONArray();
                JSONObject message = new JSONObject();
                message.put("Message", "卷号超出交货辅助数量！");
                errors.add(message);
                isSuccess.put("Errors", errors);
                JSONObject responseStatus = new JSONObject();
                responseStatus.put("ResponseStatus", isSuccess);
                joPurReceive.put("Result", responseStatus);

                return joPurReceive;
            }

//            else {
//                BigDecimal actReceiveQty = ja0.getBigDecimal(2);//交货数量
//                BigDecimal qty = ja0.getBigDecimal(3);//合格数量
//                BigDecimal qty1 = ja0.getBigDecimal(4);//判退数量
//                BigDecimal qty2 = ja0.getBigDecimal(5);//让步接收数量
//                Form purReceiveForm = purReceiveUpdateQty(Integer.parseInt(checkListform.getReceiveFid()),//交货数量
//                        Integer.parseInt(checkListform.getReceiveFEntryId()), checkJoinQty.add(allMeter), qty, qty1, qty2);
//                joPurReceive = kingdeeFormSaveSoso.purReceiveSSA(purReceiveForm);//保存收料通知单
//            }
        }

        JSONObject isSuccess = new JSONObject();
        isSuccess.put("IsSuccess", true);
        JSONObject responseStatus = new JSONObject();
        responseStatus.put("ResponseStatus", isSuccess);
        joPurReceive.put("Result", responseStatus);
        return joPurReceive;

    }

    public Form purReceiveUpdateQty(int fid, int fEntryId, BigDecimal checkJoinQty, BigDecimal qty, BigDecimal qty1, BigDecimal qty2){
        Form form=new Form();
        DataEntity  dataEntity=new DataEntity();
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
