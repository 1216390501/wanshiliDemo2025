package com.chenmasoft.kingdeetofeishu.pojo.formPojo;

import com.alibaba.fastjson.annotation.JSONField;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;

@NoArgsConstructor
@Data
public class CheckListModel {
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
     * F_SLTZD1 通知单单号
     */
    @JSONField(name = "F_SLTZD1",ordinal = 2)
    private String F_SLTZD1;

    /**
     * F_JYLX
     */
    @JSONField(name = "F_JYLX",ordinal = 2)
    private String F_JYLX;

    /**
     * fDATE
     */
    @JSONField(name = "FDATE",ordinal = 3)
    private String fDATE;
    /**
     * F_ 检验员
     */
    @JSONField(name = "F_",ordinal = 3)
    private HashMap F_;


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
     * PH值：F_PH3
     */
    @JSONField(name = "F_PH3",ordinal = 9)
    private String F_PH3;
    /**
     * 实测姆米数：F_SCMMS
     */
    @JSONField(name = "F_SCMMS",ordinal = 9)
    private String F_SCMMS;
    /**
     * 实测纬密：F_scwm
     */
    @JSONField(name = "F_scwm",ordinal = 9)
    private String F_scwm;
    /**
     * 实测门幅：F_SCMF
     */
    @JSONField(name = "F_SCMF",ordinal = 9)
    private String F_SCMF;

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
     * fInspectorId
     */
    @JSONField(name = "FInspectorId",ordinal = 10)
    private HashMap fInspectorId;
    /**
     * fEntity
     */
    @JSONField(name = "FEntity",ordinal = 11)
    private List<CheckListEntity> fEntity;
}
