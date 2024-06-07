package com.chenmasoft.kingdeetofeishu.dao.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
public class CheckList2 {
    private String materialNumber;
    private String materialName;
    private String specification;//规格型号
    private String upstreamNumber;//源单编号
    private String scddhNumber;//自制生产订单编号
    private String orgNumber;
    private String isPass;
    private String unitNumber;
    private String bagNumber;
    private String bagNote;
    private String billTypeNumber;
    private String supplierNumber;
    private String auxPropId;
    private String lotNumber;
    private String extAuxUnitNumber;
    private String qty6;
    private String baseUnitNumber;
    private String actReceiveQty;
    private String sourceBillNo;
    private String checkerNumber;
    private String fid;
    private String receiveFid;
    private String receiveFEntryId;
    private CheckEntry2[] checkListArray;
    private CheckEntryCD2[] checkListCdArray;
    private String gangNumber;
    private String jylx;//检验类型
    private String tflx;//投放类型
    private String flNumber;
    private String flNote;
    private String barCodevalue;
    private String color;
    private String OperNumber;


    private String xsy;
    private String ywbm;
    private String kh;
    private String gys;
    private String ck;
    private String clickjh;
    private String fdata;





/*
//    private CheckListArray[] checkListArray;

    private String shice;
    private String fenshu;
    private String jwdu;
    private String alldoor1;
    private String alldoor2;
    private String alldoor3;
    private String avalibledoor1;
    private String avalibledoor2;
    private String avalibledoor3;
    private String canyu;
    private String canyuvalue;
    private String rollmiddle;
    private String rollmiddlevalue;
    private String rolltail;
    private String rolltailvalue;
*/
}
