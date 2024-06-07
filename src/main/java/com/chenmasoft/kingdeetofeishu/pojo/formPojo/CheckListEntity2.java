package com.chenmasoft.kingdeetofeishu.pojo.formPojo;

import com.alibaba.fastjson.annotation.JSONField;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;

@NoArgsConstructor
@Data
public class CheckListEntity2 {
    /**
     * fMaterialId
     */
    @JSONField(name = "FMaterialId",ordinal = 1)
    private HashMap fMaterialId;
    /**
     * fUnitID
     */
    @JSONField(name = "FUnitID",ordinal = 5)
    private HashMap fUnitID;
    /**
     * fBaseUnitId
     */
    @JSONField(name = "FBaseUnitId",ordinal = 6)
    private HashMap fBaseUnitId;
    /**
     * fInspectQty
     */
    @JSONField(name = "FInspectQty",ordinal = 10)
    private BigDecimal fInspectQty;
    /**
     * fQualifiedQty
     */
    @JSONField(name = "FQualifiedQty",ordinal = 20)
    private BigDecimal fQualifiedQty;
    /**
     * fUnqualifiedQty
     */
    @JSONField(name = "FUnqualifiedQty",ordinal = 30)
    private BigDecimal fUnqualifiedQty;
    /**
     * 销售订单
     */
    @JSONField(name = "F_SUWI_XSDDH",ordinal = 30)
    private String F_SUWI_XSDDH;

    /**
     * 花号
     */
    @JSONField(name = "F_HH",ordinal = 31)
    private String F_HH;

    /**
     * 花型描述
     */
    @JSONField(name = "F_HXMS",ordinal = 32)
    private String F_HXMS;

    /**
     * fInspectResult
     */
    @JSONField(name = "FInspectResult",ordinal = 40)
    private String fInspectResult;
    /**
     * F_MS2米数
     */
    @JSONField(name = "F_MS2",ordinal = 41)
    private String F_MS2;
    /**
     * F_JH
     */
    @JSONField(name = "F_JH",ordinal = 42)
    private String F_JH;
    /**
     * F_TXM
     */
    @JSONField(name = "F_TXM",ordinal = 43)
    private String F_TXM;
    /**
     * F_WTMS
     */
    @JSONField(name = "F_WTMS",ordinal = 44)
    private String F_WTMS;

    /**
     * FLot
     */
    @JSONField(name = "FLot",ordinal = 44)
    private HashMap FLot;


    /**
     * FSupplierId 供应商
     */
    @JSONField(name = "FSupplierId",ordinal = 45)
    private HashMap FSupplierId;

    /**
     * FStockId 仓库
     */
    @JSONField(name = "FStockId",ordinal = 45)
    private HashMap FStockId;

    /**
     * FSrcBillType0
     */
    @JSONField(name = "FSrcBillType0",ordinal = 46)
    private String FSrcBillType0;
    /**
     * fSrcBillNo0
     */
    @JSONField(name = "FSrcBillNo0",ordinal = 47)
    private String fSrcBillNo0;
    /**
     * FSrcInterId0
     */
    @JSONField(name = "FSrcInterId0",ordinal = 48)
    private int FSrcInterId0;
    /**
     * FSrcEntryId0
     */
    @JSONField(name = "FSrcEntryId0",ordinal = 49)
    private int FSrcEntryId0;

    /**
     * 实测值F_SCZ
     */
    @JSONField(name = "F_SCZ",ordinal = 50)
    private String F_SCZ;
    /**
     * 份数F_FS
     */
    @JSONField(name = "F_FS",ordinal = 51)
    private String F_FS;
    /**
     * 纬弓/纬斜高度F_GD
     */
    @JSONField(name = "F_GD",ordinal = 52)
    private String F_GD;
    /**
     * 全门幅1
     */
    @JSONField(name = "F_QMF1",ordinal = 53)
    private String F_QMF1;
    /**
     * 全门幅2
     */
    @JSONField(name = "F_QMF2",ordinal = 54)
    private String F_QMF2;
    /**
     * 全门幅3
     */
    @JSONField(name = "F_QMF3",ordinal = 55)
    private String F_QMF3;
    /**
     * 有效门幅1
     */
    @JSONField(name = "F_YXMF1",ordinal = 56)
    private String F_YXMF1;
    /**
     * 全门幅2
     */
    @JSONField(name = "F_YXMF2",ordinal = 57)
    private String F_YXMF2;
    /**
     * 全门幅3
     */
    @JSONField(name = "F_YXMF3",ordinal = 58)
    private String F_YXMF3;
    /**
     * 与参考样
     * 符合 不符合
     */
    @JSONField(name = "F_YCKY",ordinal = 59)
    private String F_YCKY;
    /**
     * 与参考样值
     */
    @JSONField(name = "F_YCKYZ",ordinal = 60)
    private String F_YCKYZ;
    /**
     * 卷内边中差
     * 符合 不符合
     */
    @JSONField(name = "F_JNBZC",ordinal = 62)
    private String F_JNBZC;
    /**
     * 卷内边中差值
     */
    @JSONField(name = "F_JNBZ",ordinal = 64)
    private String F_JNBZ;
    /**
     * 卷内边尾差
     * 符合 不符合
     */
    @JSONField(name = "F_JNTWC",ordinal = 66)
    private String F_JNTWC;
    /**
     * 卷内边尾差值
     */
    @JSONField(name = "F_JNTZ",ordinal = 68)
    private String F_JNTZ;

    /**
     * 卷合格判定
     */
    @JSONField(name = "F_HgpdText",ordinal = 68)
    private String F_HgpdText;

    /**
     * 辅助属性（文本）
     */
    @JSONField(name = "F_VBPS_Text",ordinal = 69)
    private String F_VBPS_Text;
    /**
     * 辅助属性（文本）
     */
    @JSONField(name = "F_Color",ordinal = 69)
    private String F_Color;

    /**
     * fPolicyDetail
     */
    @JSONField(name = "FPolicyDetail",ordinal = 90)
    private PolicyDetail[] fPolicyDetail;
//    /**
//     * FReferDetail
//     */
//    @JSONField(name = "FReferDetail",ordinal = 60)
//    private ReferDetail[] FReferDetail;
    /**
     * FEntity_Link
     */
    @JSONField(name = "FEntity_Link",ordinal = 100)
    private LinkDetail[] FEntity_Link;
    /**
     * FDefectDetail
     */
    @JSONField(name = "FDefectDetail",ordinal = 101)
    private ArrayList<DefectDetail> FDefectDetail;
}
