package com.chenmasoft.kingdeetofeishu.pojo.formPojo;

import com.alibaba.fastjson.annotation.JSONField;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.List;

@NoArgsConstructor
@Data
public class CheckListModel2 {
    /**
     * fid
     */
    @JSONField(name = "FID",ordinal = 0)
    private int fid;
    /**
     * fBillTypeID
     */
    @JSONField(name = "FBillTypeID",ordinal = 1)
    private HashMap fBillTypeID;
    /**
     * fBusinessType
     */
    @JSONField(name = "FBusinessType",ordinal = 2)
    private String fBusinessType;

    /**
     * F_SLTZD1收料通知单单号
     */
    @JSONField(name = "F_SLTZD1",ordinal = 3)
    private String F_SLTZD1;
    /**
     * F_SCDD1 生产订单编号
     */
    @JSONField(name = "F_SCDD1",ordinal = 3)
    private String F_SCDD1;

    /**
     * fDATE
     */
    @JSONField(name = "FDATE",ordinal = 3)
    private String fDATE;

    /**
     * F_JYY 检验员
     */
    @JSONField(name = "F_JYY",ordinal = 3)
    private HashMap F_JYY;

    /**
     * fSourceOrgId
     */
    @JSONField(name = "FSourceOrgId",ordinal = 4)
    private HashMap fSourceOrgId;
    /**
     * fInspectOrgId
     */
    @JSONField(name = "FInspectOrgId",ordinal = 5)
    private HashMap fInspectOrgId;
    /**
     * F_BH2
     */
    @JSONField(name = "F_BH2",ordinal = 6)
    private String F_BH2;
    /**
     * fDescription
     */
    @JSONField(name = "FDescription",ordinal = 7)
    private String fDescription;
    /**
     * F_BPJY
     */
    @JSONField(name = "F_BPJY",ordinal = 8)
    private Boolean F_BPJY;
    /**
     * F_CPJY
     */
    @JSONField(name = "F_CPJY",ordinal = 9)
    private Boolean F_CPJY;
    /**
     * fInspectorId
     */
    @JSONField(name = "FInspectorId",ordinal = 10)
    private HashMap fInspectorId;

    /**
     * F_CPJYYBASE 成品检验员
     */
    @JSONField(name = "F_CPJYYBASE",ordinal = 10)
    private HashMap F_CPJYYBASE;


    /**
     * F_VBPS_KH 客户
     */
    @JSONField(name = "F_VBPS_KH",ordinal = 7)
    private String F_VBPS_KH;

    /**
     * F_SUWI_BM2  销售部门
     */
    @JSONField(name = "F_SUWI_BM2",ordinal = 10)
    private HashMap F_SUWI_BM2;

    /**
     * F_SUWI_XSY4 销售员
     */
    @JSONField(name = "F_SUWI_XSY4",ordinal = 10)
    private HashMap F_SUWI_XSY4;

    /**
     *  F_CPJYY 条码
     */
    @JSONField(name = "F_CPJYY",ordinal = 10)
    private String F_CPJYY;

    /**
     * fEntity
     */
    @JSONField(name = "FEntity",ordinal = 11)
    private List<CheckListEntity2> fEntity;

    /**
     * 缸号
     */
    @JSONField(name = "F_GH",ordinal = 12)
    private String F_GH;

    /**
     * 检验类型
     */
    @JSONField(name = "F_JYLX",ordinal = 13)
    private String f_JYLX;
}
