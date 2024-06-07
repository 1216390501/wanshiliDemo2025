package com.chenmasoft.kingdeetofeishu.dao.entity;

import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * @ClassName CheckEntryCD2
 * @Author ：zsj
 * @Date ：25/10/2023 6:53 pm
 * @Description：
 */
@Data
@NoArgsConstructor
public class CheckEntryCD2 {
    private String cdname;//名称
    private String local;//位置
    private String cdlenth;//米数
    private String score;//个数
    private String cdvalue;//疵点值
    private String count;//总
    private String barCode;//条码
}