package com.chenmasoft.kingdeetofeishu.dao.entity;

import java.math.BigDecimal;

public class BarCodeForm {
    private String barCode;
    private String materialNumber;
    private String materialName;
    private String specification;
    private String auxProp;
    private String lot;
    private String auxUnit;
    private String auxQty;
    private String baseUnit;
    private String baseQty;
    private String supplierNumber;
    private String color;

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public String getOrgNumber() {
        return orgNumber;
    }

    public void setOrgNumber(String orgNumber) {
        this.orgNumber = orgNumber;
    }

    private String orgNumber;

    public String getfRemark() {
        return fRemark;
    }

    public void setfRemark(String fRemark) {
        this.fRemark = fRemark;
    }

    private String fRemark;
    private String JH;
    private BigDecimal F_CDZF;



    public String getMaterialNumber() {
        return materialNumber;
    }

    public void setMaterialNumber(String materialNumber) {
        this.materialNumber = materialNumber;
    }

    public String getMaterialName() {
        return materialName;
    }

    public void setMaterialName(String materialName) {
        this.materialName = materialName;
    }

    public BigDecimal getF_CDZF() {
        return F_CDZF;
    }

    public void setF_CDZF(BigDecimal f_CDZF) {
        F_CDZF = f_CDZF;
    }

    public String getSpecification() {
        return specification;
    }

    public void setSpecification(String specification) {
        this.specification = specification;
    }

    public String getAuxProp() {
        return auxProp;
    }

    public void setAuxProp(String auxProp) {
        this.auxProp = auxProp;
    }

    public String getLot() {
        return lot;
    }

    public void setLot(String lot) {
        this.lot = lot;
    }

    public String getAuxUnit() {
        return auxUnit;
    }

    public void setAuxUnit(String auxUnit) {
        this.auxUnit = auxUnit;
    }

    public String getAuxQty() {
        return auxQty;
    }

    public void setAuxQty(String auxQty) {
        this.auxQty = auxQty;
    }

    public String getBaseUnit() {
        return baseUnit;
    }

    public void setBaseUnit(String baseUnit) {
        this.baseUnit = baseUnit;
    }

    public String getBaseQty() {
        return baseQty;
    }

    public void setBaseQty(String baseQty) {
        this.baseQty = baseQty;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getBarCode() {
        return barCode;
    }

    public void setBarCode(String barCode) {
        this.barCode = barCode;
    }

    public String getJH() {
        return JH;
    }

    public void setJH(String JH) {
        this.JH = JH;
    }
}

