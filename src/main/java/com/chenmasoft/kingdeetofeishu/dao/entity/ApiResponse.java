package com.chenmasoft.kingdeetofeishu.dao.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * @author Anker
 * @date 2024年09月12日 15:13
 * @Description：
 */
@NoArgsConstructor
@Data
@AllArgsConstructor
public class ApiResponse {
    private int code;
    private Object  data;
    private String message;
}
